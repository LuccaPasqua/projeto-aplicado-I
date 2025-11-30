import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  dog1: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dog',
    required: true
  },
  dog2: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Dog',
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'unmatched'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Índice composto para evitar duplicatas
matchSchema.index({ dog1: 1, dog2: 1 }, { unique: true });

const Match = mongoose.model('Match', matchSchema);

export default Match;

