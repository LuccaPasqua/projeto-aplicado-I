import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Dog from './models/Dog.js';
import Match from './models/Match.js';
import Message from './models/Message.js';

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/auau-match');
    console.log('✅ MongoDB conectado');
  } catch (error) {
    console.error('❌ Erro ao conectar:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Limpar banco de dados
    await User.deleteMany();
    await Dog.deleteMany();
    await Match.deleteMany();
    await Message.deleteMany();
    console.log('🗑️  Banco de dados limpo');

    // Criar usuários
    const users = await User.create([
      {
        name: 'João Silva',
        email: 'joao@example.com',
        password: '123456',
        phone: '(11) 98765-4321',
        location: {
          city: 'São Paulo',
          state: 'SP',
          coordinates: { lat: -23.5505, lng: -46.6333 }
        }
      },
      {
        name: 'Maria Santos',
        email: 'maria@example.com',
        password: '123456',
        phone: '(11) 91234-5678',
        location: {
          city: 'São Paulo',
          state: 'SP',
          coordinates: { lat: -23.5489, lng: -46.6388 }
        }
      },
      {
        name: 'Pedro Oliveira',
        email: 'pedro@example.com',
        password: '123456',
        phone: '(21) 99876-5432',
        location: {
          city: 'Rio de Janeiro',
          state: 'RJ',
          coordinates: { lat: -22.9068, lng: -43.1729 }
        }
      },
      {
        name: 'Ana Costa',
        email: 'ana@example.com',
        password: '123456',
        phone: '(11) 97654-3210',
        location: {
          city: 'São Paulo',
          state: 'SP',
          coordinates: { lat: -23.5629, lng: -46.6544 }
        }
      }
    ]);

    console.log('✅ Usuários criados');

    // Criar cachorros
    const dogs = await Dog.create([
      {
        owner: users[0]._id,
        name: 'Rex',
        breed: 'Golden Retriever',
        age: 3,
        gender: 'Macho',
        size: 'Grande',
        bio: 'Adoro brincar no parque e fazer novos amigos! 🎾',
        photos: ['https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=500'],
        vaccinated: true,
        neutered: true,
        lookingFor: 'Amizade'
      },
      {
        owner: users[1]._id,
        name: 'Luna',
        breed: 'Labrador',
        age: 2,
        gender: 'Fêmea',
        size: 'Grande',
        bio: 'Energética e carinhosa, amo correr na praia! 🌊',
        photos: ['https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500'],
        vaccinated: true,
        neutered: false,
        lookingFor: 'Ambos'
      },
      {
        owner: users[2]._id,
        name: 'Thor',
        breed: 'Husky Siberiano',
        age: 4,
        gender: 'Macho',
        size: 'Grande',
        bio: 'Forte e aventureiro, sempre pronto para explorar! 🏔️',
        photos: ['https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=500'],
        vaccinated: true,
        neutered: true,
        lookingFor: 'Amizade'
      },
      {
        owner: users[3]._id,
        name: 'Bella',
        breed: 'Poodle',
        age: 1,
        gender: 'Fêmea',
        size: 'Pequeno',
        bio: 'Pequena, fofa e cheia de energia! Adoro brincar! 💕',
        photos: ['https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=500'],
        vaccinated: true,
        neutered: false,
        lookingFor: 'Amizade'
      },
      {
        owner: users[0]._id,
        name: 'Max',
        breed: 'Beagle',
        age: 5,
        gender: 'Macho',
        size: 'Médio',
        bio: 'Calmo e amigável, perfeito para passeios relaxantes 🍃',
        photos: ['https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=500'],
        vaccinated: true,
        neutered: true,
        lookingFor: 'Amizade'
      },
      {
        owner: users[1]._id,
        name: 'Nina',
        breed: 'Bulldog Francês',
        age: 2,
        gender: 'Fêmea',
        size: 'Pequeno',
        bio: 'Companheira leal e muito carinhosa! 🥰',
        photos: ['https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=500'],
        vaccinated: true,
        neutered: false,
        lookingFor: 'Ambos'
      },
      {
        owner: users[2]._id,
        name: 'Duke',
        breed: 'Pastor Alemão',
        age: 3,
        gender: 'Macho',
        size: 'Grande',
        bio: 'Protetor e inteligente, ótimo companheiro! 🦮',
        photos: ['https://images.unsplash.com/photo-1568572933382-74d440642117?w=500'],
        vaccinated: true,
        neutered: true,
        lookingFor: 'Amizade'
      },
      {
        owner: users[3]._id,
        name: 'Mel',
        breed: 'Shih Tzu',
        age: 4,
        gender: 'Fêmea',
        size: 'Pequeno',
        bio: 'Doce como mel, adoro colo e carinho! 🍯',
        photos: ['https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=500'],
        vaccinated: true,
        neutered: true,
        lookingFor: 'Amizade'
      }
    ]);

    console.log('✅ Cachorros criados');

    // Criar alguns likes para demonstração
    dogs[0].likes.push(dogs[1]._id);
    dogs[1].likes.push(dogs[0]._id);
    await dogs[0].save();
    await dogs[1].save();

    // Criar um match
    const match = await Match.create({
      dog1: dogs[0]._id,
      dog2: dogs[1]._id
    });

    console.log('✅ Match criado');

    // Criar algumas mensagens
    await Message.create([
      {
        match: match._id,
        sender: users[0]._id,
        content: 'Olá! Rex adoraria conhecer a Luna! 🐕'
      },
      {
        match: match._id,
        sender: users[1]._id,
        content: 'Oi! Luna também está animada! Quando podemos marcar um encontro?'
      },
      {
        match: match._id,
        sender: users[0]._id,
        content: 'Que tal sábado no parque? 🌳'
      }
    ]);

    console.log('✅ Mensagens criadas');
    console.log('\n🎉 Seed completo! Dados de exemplo criados com sucesso!');
    console.log('\n📧 Usuários de teste:');
    console.log('   Email: joao@example.com | Senha: 123456');
    console.log('   Email: maria@example.com | Senha: 123456');
    console.log('   Email: pedro@example.com | Senha: 123456');
    console.log('   Email: ana@example.com | Senha: 123456');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao popular banco:', error);
    process.exit(1);
  }
};

connectDB().then(seedData);
