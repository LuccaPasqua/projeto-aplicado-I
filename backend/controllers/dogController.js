import Dog from '../models/Dog.js';

// @desc    Criar perfil de cachorro
// @route   POST /api/dogs
// @access  Private
export const createDog = async (req, res) => {
  try {
    const { name, breed, age, gender, size, bio, vaccinated, neutered, lookingFor } = req.body;

    const photos = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const dog = await Dog.create({
      owner: req.user._id,
      name,
      breed,
      age,
      gender,
      size,
      bio,
      photos,
      vaccinated,
      neutered,
      lookingFor
    });

    res.status(201).json(dog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obter todos os cachorros do usuário
// @route   GET /api/dogs/my-dogs
// @access  Private
export const getMyDogs = async (req, res) => {
  try {
    const dogs = await Dog.find({ owner: req.user._id });
    res.json(dogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obter cachorro por ID
// @route   GET /api/dogs/:id
// @access  Private
export const getDogById = async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.id).populate('owner', 'name phone location');
    
    if (!dog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    res.json(dog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Atualizar perfil de cachorro
// @route   PUT /api/dogs/:id
// @access  Private
export const updateDog = async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.id);

    if (!dog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    // Verificar se o usuário é o dono
    if (dog.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const updatedFields = {
      name: req.body.name || dog.name,
      breed: req.body.breed || dog.breed,
      age: req.body.age || dog.age,
      gender: req.body.gender || dog.gender,
      size: req.body.size || dog.size,
      bio: req.body.bio || dog.bio,
      vaccinated: req.body.vaccinated !== undefined ? req.body.vaccinated : dog.vaccinated,
      neutered: req.body.neutered !== undefined ? req.body.neutered : dog.neutered,
      lookingFor: req.body.lookingFor || dog.lookingFor,
      active: req.body.active !== undefined ? req.body.active : dog.active
    };

    // Handle photos: keep existing photos + add new ones
    let photos = [];
    
    // Add existing photos that weren't removed
    if (req.body.existingPhotos) {
      if (Array.isArray(req.body.existingPhotos)) {
        photos = [...req.body.existingPhotos];
      } else {
        photos = [req.body.existingPhotos];
      }
    }
    
    // Add new uploaded photos
    if (req.files && req.files.length > 0) {
      const newPhotos = req.files.map(file => `/uploads/${file.filename}`);
      photos = [...photos, ...newPhotos];
    }
    
    // Only update photos if there are changes
    if (photos.length > 0 || req.body.existingPhotos !== undefined) {
      updatedFields.photos = photos;
    }

    const updatedDog = await Dog.findByIdAndUpdate(
      req.params.id,
      updatedFields,
      { new: true, runValidators: true }
    );

    res.json(updatedDog);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Deletar cachorro
// @route   DELETE /api/dogs/:id
// @access  Private
export const deleteDog = async (req, res) => {
  try {
    const dog = await Dog.findById(req.params.id);

    if (!dog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    // Verificar se o usuário é o dono
    if (dog.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    await Dog.findByIdAndDelete(req.params.id);
    res.json({ message: 'Cachorro removido com sucesso' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Obter cachorros para swipe (excluindo os próprios e já avaliados)
// @route   GET /api/dogs/discover/:dogId
// @access  Private
export const getDiscoverDogs = async (req, res) => {
  try {
    const currentDog = await Dog.findById(req.params.dogId);

    if (!currentDog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    // Verificar se o usuário é o dono
    if (currentDog.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    // IDs para excluir: próprio cachorro, likes e dislikes
    const excludeIds = [
      currentDog._id,
      ...currentDog.likes,
      ...currentDog.dislikes
    ];

    // Buscar cachorros ativos, excluindo os já avaliados
    const dogs = await Dog.find({
      _id: { $nin: excludeIds },
      active: true
    })
    .populate('owner', 'name location')
    .limit(50);

    res.json(dogs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like/Dislike em um cachorro
// @route   POST /api/dogs/:dogId/swipe
// @access  Private
export const swipeDog = async (req, res) => {
  try {
    const { targetDogId, action } = req.body; // action: 'like' or 'dislike'
    const currentDog = await Dog.findById(req.params.dogId);

    if (!currentDog) {
      return res.status(404).json({ message: 'Cachorro não encontrado' });
    }

    // Verificar se o usuário é o dono
    if (currentDog.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Não autorizado' });
    }

    const targetDog = await Dog.findById(targetDogId);

    if (!targetDog) {
      return res.status(404).json({ message: 'Cachorro alvo não encontrado' });
    }

    if (action === 'like') {
      // Adicionar like
      if (!currentDog.likes.includes(targetDogId)) {
        currentDog.likes.push(targetDogId);
        await currentDog.save();

        // Verificar se é um match (o outro também deu like)
        if (targetDog.likes.includes(currentDog._id)) {
          // Criar match
          const Match = (await import('../models/Match.js')).default;
          
          // Verificar se o match já existe
          const existingMatch = await Match.findOne({
            $or: [
              { dog1: currentDog._id, dog2: targetDog._id },
              { dog1: targetDog._id, dog2: currentDog._id }
            ]
          });

          if (!existingMatch) {
            const match = await Match.create({
              dog1: currentDog._id,
              dog2: targetDog._id
            });

            return res.json({
              message: 'É um match! 🎉',
              match: true,
              matchId: match._id
            });
          }
        }

        res.json({ message: 'Like enviado!', match: false });
      } else {
        res.json({ message: 'Você já deu like neste cachorro' });
      }
    } else if (action === 'dislike') {
      // Adicionar dislike
      if (!currentDog.dislikes.includes(targetDogId)) {
        currentDog.dislikes.push(targetDogId);
        await currentDog.save();
      }
      res.json({ message: 'Dislike registrado' });
    } else {
      res.status(400).json({ message: 'Ação inválida' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

