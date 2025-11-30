import mongoose from 'mongoose';

const dogSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Nome do cachorro é obrigatório'],
    trim: true
  },
  breed: {
    type: String,
    required: [true, 'Raça é obrigatória'],
    trim: true
  },
  age: {
    type: Number,
    required: [true, 'Idade é obrigatória'],
    min: 0
  },
  gender: {
    type: String,
    enum: ['Macho', 'Fêmea'],
    required: true
  },
  size: {
    type: String,
    enum: ['Pequeno', 'Médio', 'Grande'],
    required: true
  },
  bio: {
    type: String,
    maxlength: 500
  },
  photos: [{
    type: String
  }],
  vaccinated: {
    type: Boolean,
    default: false
  },
  neutered: {
    type: Boolean,
    default: false
  },
  lookingFor: {
    type: String,
    enum: ['Amizade', 'Acasalamento', 'Ambos'],
    default: 'Amizade'
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dog'
  }],
  dislikes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dog'
  }],
  active: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Índice para buscas geoespaciais futuras
dogSchema.index({ 'owner': 1 });

const Dog = mongoose.model('Dog', dogSchema);

export default Dog;

