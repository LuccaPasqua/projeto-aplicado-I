import Message from '../models/Message.js';
import Match from '../models/Match.js';
import Dog from '../models/Dog.js';

// @desc    Obter mensagens de um match
// @route   GET /api/chat/:matchId
// @access  Private
export const getMessages = async (req, res) => {
  try {
    const match = await Match.findById(req.params.matchId)
      .populate('dog1', 'owner')
      .populate('dog2', 'owner');

    if (!match) {
      return res.status(404).json({ message: 'Match não encontrado' });
    }

    // Verificar se o usuário é dono de um dos cachorros
    const isDog1Owner = match.dog1.owner.toString() === req.user._id.toString();
    const isDog2Owner = match.dog2.owner.toString() === req.user._id.toString();

    if (!isDog1Owner && !isDog2Owner) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const messages = await Message.find({ match: req.params.matchId })
      .populate('sender', 'name')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Enviar mensagem
// @route   POST /api/chat/:matchId
// @access  Private
export const sendMessage = async (req, res) => {
  try {
    const { content } = req.body;

    const match = await Match.findById(req.params.matchId)
      .populate('dog1', 'owner')
      .populate('dog2', 'owner');

    if (!match) {
      return res.status(404).json({ message: 'Match não encontrado' });
    }

    // Verificar se o usuário é dono de um dos cachorros
    const isDog1Owner = match.dog1.owner.toString() === req.user._id.toString();
    const isDog2Owner = match.dog2.owner.toString() === req.user._id.toString();

    if (!isDog1Owner && !isDog2Owner) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const message = await Message.create({
      match: req.params.matchId,
      sender: req.user._id,
      content
    });

    const populatedMessage = await Message.findById(message._id).populate('sender', 'name');

    // Emitir via Socket.IO
    const io = req.app.get('io');
    io.to(req.params.matchId).emit('receive_message', populatedMessage);

    res.status(201).json(populatedMessage);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Marcar mensagens como lidas
// @route   PUT /api/chat/:matchId/read
// @access  Private
export const markAsRead = async (req, res) => {
  try {
    const match = await Match.findById(req.params.matchId)
      .populate('dog1', 'owner')
      .populate('dog2', 'owner');

    if (!match) {
      return res.status(404).json({ message: 'Match não encontrado' });
    }

    // Verificar se o usuário é dono de um dos cachorros
    const isDog1Owner = match.dog1.owner.toString() === req.user._id.toString();
    const isDog2Owner = match.dog2.owner.toString() === req.user._id.toString();

    if (!isDog1Owner && !isDog2Owner) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    // Marcar todas as mensagens do match como lidas (exceto as do próprio usuário)
    await Message.updateMany(
      {
        match: req.params.matchId,
        sender: { $ne: req.user._id },
        read: false
      },
      { read: true }
    );

    res.json({ message: 'Mensagens marcadas como lidas' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

