import Match from '../models/Match.js';
import Dog from '../models/Dog.js';

// @desc    Obter todos os matches de um cachorro
// @route   GET /api/matches/:dogId
// @access  Private
export const getDogMatches = async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.dogId);

    if (!dog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    // Verificar se o usuário é o dono
    if (dog.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const matches = await Match.find({
      $or: [{ dog1: req.params.dogId }, { dog2: req.params.dogId }],
      status: 'active'
    })
    .populate({
      path: 'dog1',
      populate: { path: 'owner', select: 'name phone location' }
    })
    .populate({
      path: 'dog2',
      populate: { path: 'owner', select: 'name phone location' }
    })
    .sort({ createdAt: -1 });

    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obter match por ID
// @route   GET /api/matches/match/:matchId
// @access  Private
export const getMatchById = async (req, res) => {
  try {
    const match = await Match.findById(req.params.matchId)
      .populate({
        path: 'dog1',
        populate: { path: 'owner', select: 'name phone location' }
      })
      .populate({
        path: 'dog2',
        populate: { path: 'owner', select: 'name phone location' }
      });

    if (!match) {
      return res.status(404).json({ message: 'Match não encontrado' });
    }

    // Verificar se o usuário é dono de um dos cachorros
    const isDog1Owner = match.dog1.owner._id.toString() === req.user._id.toString();
    const isDog2Owner = match.dog2.owner._id.toString() === req.user._id.toString();

    if (!isDog1Owner && !isDog2Owner) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    res.json(match);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Desfazer match
// @route   DELETE /api/matches/:matchId
// @access  Private
export const unmatch = async (req, res) => {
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

    match.status = 'unmatched';
    await match.save();

    res.json({ message: 'Match desfeito com sucesso' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

