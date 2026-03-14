import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

// --- Models (inline to avoid import issues with ESM/seed runner) ---
const UserSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 3 },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
}, { timestamps: true });

const QuestionSchema = new mongoose.Schema({
    type: { type: String, enum: ['verbal', 'academic'], required: true },
    subject: { type: String, default: '' },
    text: { type: String, required: true },
    options: { type: [String], required: true },
    correctAnswer: { type: Number, required: true, min: 0, max: 3 },
}, { timestamps: true });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Question = mongoose.models.Question || mongoose.model('Question', QuestionSchema);

// --- Verbal Questions ---
const verbalQuestions = [
    { type: 'verbal', text: 'What is the synonym of "Rapid"?', options: ['Fast', 'Weak', 'Heavy', 'Slow'], correctAnswer: 0 },
    { type: 'verbal', text: 'What is the antonym of "Benevolent"?', options: ['Kind', 'Cruel', 'Generous', 'Caring'], correctAnswer: 1 },
    { type: 'verbal', text: 'Choose the correct analogy: Book is to Reading as Fork is to ___', options: ['Drawing', 'Writing', 'Eating', 'Cooking'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the synonym of "Abundant"?', options: ['Scarce', 'Plentiful', 'Little', 'Rare'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the antonym of "Transparent"?', options: ['Clear', 'Visible', 'Opaque', 'Obvious'], correctAnswer: 2 },
    { type: 'verbal', text: 'Complete the sentence: The soldier showed great ___ in battle.', options: ['Fear', 'Cowardice', 'Valor', 'Weakness'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the synonym of "Commence"?', options: ['End', 'Begin', 'Stop', 'Pause'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the antonym of "Diligent"?', options: ['Hardworking', 'Lazy', 'Careful', 'Active'], correctAnswer: 1 },
    { type: 'verbal', text: 'Choose the word most similar to "Eloquent":', options: ['Silent', 'Articulate', 'Dumb', 'Quiet'], correctAnswer: 1 },
    { type: 'verbal', text: 'Pen is to Writer as Sword is to ___', options: ['Doctor', 'Soldier', 'Teacher', 'Farmer'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the synonym of "Diminish"?', options: ['Increase', 'Grow', 'Reduce', 'Expand'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the antonym of "Victory"?', options: ['Win', 'Success', 'Defeat', 'Triumph'], correctAnswer: 2 },
    { type: 'verbal', text: 'Which word means "to make better"?', options: ['Worsen', 'Ameliorate', 'Decline', 'Destroy'], correctAnswer: 1 },
    { type: 'verbal', text: 'Complete: Eye is to See as Ear is to ___', options: ['Talk', 'Hear', 'Touch', 'Smell'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the synonym of "Courageous"?', options: ['Timid', 'Fearful', 'Brave', 'Shy'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the antonym of "Ancient"?', options: ['Old', 'Modern', 'Past', 'Historic'], correctAnswer: 1 },
    { type: 'verbal', text: 'Which word is most opposite to "Generous"?', options: ['Stingy', 'Kind', 'Giving', 'Liberal'], correctAnswer: 0 },
    { type: 'verbal', text: 'What is the synonym of "Endeavor"?', options: ['Laziness', 'Attempt', 'Rest', 'Sleep'], correctAnswer: 1 },
    { type: 'verbal', text: 'Fish is to Water as Bird is to ___', options: ['Sky', 'Tree', 'Nest', 'Ground'], correctAnswer: 0 },
    { type: 'verbal', text: 'What is the antonym of "Hostile"?', options: ['Aggressive', 'Angry', 'Friendly', 'Rude'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the synonym of "Persist"?', options: ['Quit', 'Continue', 'Stop', 'Give up'], correctAnswer: 1 },
    { type: 'verbal', text: 'Choose the correct meaning of "Ambiguous":', options: ['Clear', 'Uncertain', 'Obvious', 'Simple'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the antonym of "Prosperous"?', options: ['Rich', 'Wealthy', 'Poor', 'Affluent'], correctAnswer: 2 },
    { type: 'verbal', text: 'Wheel is to Vehicle as Leg is to ___', options: ['Arm', 'Body', 'Table', 'Floor'], correctAnswer: 2 },
    { type: 'verbal', text: 'What is the synonym of "Comprehend"?', options: ['Ignore', 'Understand', 'Forget', 'Confuse'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the antonym of "Conceal"?', options: ['Hide', 'Cover', 'Reveal', 'Bury'], correctAnswer: 2 },
    { type: 'verbal', text: 'Which word means "easily broken"?', options: ['Strong', 'Fragile', 'Tough', 'Durable'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the synonym of "Audacious"?', options: ['Timid', 'Bold', 'Cowardly', 'Shy'], correctAnswer: 1 },
    { type: 'verbal', text: 'Complete: Doctor is to Hospital as Teacher is to ___', options: ['Market', 'School', 'Office', 'Factory'], correctAnswer: 1 },
    { type: 'verbal', text: 'What is the antonym of "Monotonous"?', options: ['Boring', 'Dull', 'Exciting', 'Tedious'], correctAnswer: 2 },
];

// --- Academic Questions ---
const academicQuestions = [
    { type: 'academic', subject: 'Mathematics', text: 'What is the value of 15 × 12?', options: ['160', '180', '170', '190'], correctAnswer: 1 },
    { type: 'academic', subject: 'Mathematics', text: 'If x + 5 = 12, what is x?', options: ['5', '6', '7', '8'], correctAnswer: 2 },
    { type: 'academic', subject: 'Mathematics', text: 'What is 25% of 200?', options: ['25', '40', '50', '75'], correctAnswer: 2 },
    { type: 'academic', subject: 'Mathematics', text: 'What is the square root of 144?', options: ['10', '11', '12', '14'], correctAnswer: 2 },
    { type: 'academic', subject: 'Mathematics', text: 'What is 3³?', options: ['9', '18', '27', '81'], correctAnswer: 2 },
    { type: 'academic', subject: 'Mathematics', text: 'A triangle has angles 60° and 70°. What is the third angle?', options: ['40°', '50°', '60°', '70°'], correctAnswer: 1 },
    { type: 'academic', subject: 'Mathematics', text: 'What is the LCM of 4 and 6?', options: ['12', '24', '6', '8'], correctAnswer: 0 },
    { type: 'academic', subject: 'Mathematics', text: 'If a rectangle has length 8 and width 5, what is its area?', options: ['35', '30', '40', '45'], correctAnswer: 2 },
    { type: 'academic', subject: 'English', text: 'Which sentence is grammatically correct?', options: ['He go to school.', 'He goes to school.', 'He going to school.', 'He gone to school.'], correctAnswer: 1 },
    { type: 'academic', subject: 'English', text: 'What is the plural of "Child"?', options: ['Childs', 'Childrens', 'Children', 'Childres'], correctAnswer: 2 },
    { type: 'academic', subject: 'English', text: 'Which is a pronoun?', options: ['Run', 'Beautiful', 'He', 'Quickly'], correctAnswer: 2 },
    { type: 'academic', subject: 'English', text: 'What is the past tense of "Go"?', options: ['Goed', 'Gone', 'Going', 'Went'], correctAnswer: 3 },
    { type: 'academic', subject: 'English', text: 'Which is an adjective?', options: ['Run', 'Happy', 'Quickly', 'Above'], correctAnswer: 1 },
    { type: 'academic', subject: 'English', text: 'Choose the correct spelling:', options: ['Recieve', 'Receive', 'Receve', 'Receeve'], correctAnswer: 1 },
    { type: 'academic', subject: 'General Knowledge', text: 'What is the capital of Pakistan?', options: ['Karachi', 'Lahore', 'Islamabad', 'Peshawar'], correctAnswer: 2 },
    { type: 'academic', subject: 'General Knowledge', text: 'Who was the first Prime Minister of Pakistan?', options: ['Quaid-e-Azam', 'Liaquat Ali Khan', 'Ayub Khan', 'Zulfikar Ali Bhutto'], correctAnswer: 1 },
    { type: 'academic', subject: 'General Knowledge', text: 'What is the national language of Pakistan?', options: ['English', 'Punjabi', 'Urdu', 'Sindhi'], correctAnswer: 2 },
    { type: 'academic', subject: 'General Knowledge', text: 'When did Pakistan become independent?', options: ['1945', '1946', '1947', '1948'], correctAnswer: 2 },
    { type: 'academic', subject: 'General Knowledge', text: 'What is the highest peak in Pakistan?', options: ['K2', 'Nanga Parbat', 'Rakaposhi', 'Tirich Mir'], correctAnswer: 0 },
    { type: 'academic', subject: 'General Knowledge', text: 'Which river is the longest in Pakistan?', options: ['Chenab', 'Ravi', 'Indus', 'Jhelum'], correctAnswer: 2 },
    { type: 'academic', subject: 'General Knowledge', text: 'How many provinces does Pakistan have?', options: ['3', '4', '5', '6'], correctAnswer: 1 },
    { type: 'academic', subject: 'General Knowledge', text: 'What is the national flower of Pakistan?', options: ['Rose', 'Jasmine', 'Sunflower', 'Tulip'], correctAnswer: 1 },
    { type: 'academic', subject: 'Physics', text: 'What is the SI unit of force?', options: ['Joule', 'Newton', 'Watt', 'Pascal'], correctAnswer: 1 },
    { type: 'academic', subject: 'Physics', text: 'What is the speed of light?', options: ['3 × 10⁶ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '3 × 10⁴ m/s'], correctAnswer: 1 },
    { type: 'academic', subject: 'Physics', text: 'What is the unit of electric current?', options: ['Volt', 'Ohm', 'Ampere', 'Watt'], correctAnswer: 2 },
    { type: 'academic', subject: 'Physics', text: 'Which of these is a vector quantity?', options: ['Speed', 'Mass', 'Temperature', 'Velocity'], correctAnswer: 3 },
    { type: 'academic', subject: 'Physics', text: 'What is the acceleration due to gravity on Earth?', options: ['8.9 m/s²', '9.8 m/s²', '10.8 m/s²', '11.2 m/s²'], correctAnswer: 1 },
    { type: 'academic', subject: 'Physics', text: 'What is Ohm\'s Law?', options: ['V = IR', 'V = I/R', 'V = I + R', 'V = I - R'], correctAnswer: 0 },
    { type: 'academic', subject: 'Physics', text: 'What device measures electric current?', options: ['Voltmeter', 'Ammeter', 'Barometer', 'Thermometer'], correctAnswer: 1 },
    { type: 'academic', subject: 'Physics', text: 'Energy can neither be created nor destroyed. This is the law of:', options: ['Momentum', 'Conservation of energy', 'Gravity', 'Thermodynamics'], correctAnswer: 1 },
];

async function seed() {
    if (!MONGODB_URI) {
        console.error('❌ MONGODB_URI not set. Please set it in .env.local');
        process.exit(1);
    }

    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Import bcryptjs dynamically
        const bcrypt = await import('bcryptjs');

        // Create admin user
        const existingAdmin = await User.findOne({ email: 'amita@gmail.com' });
        if (!existingAdmin) {
            const hashedPassword = await bcrypt.hash('123', 12);
            await User.create({
                name: 'Amita Admin',
                email: 'amita@gmail.com',
                password: hashedPassword,
                role: 'admin',
            });
            console.log('✅ Admin user created: amita@gmail.com / 123');
        } else {
            console.log('ℹ️  Admin user already exists');
        }

        // Seed questions
        const existingCount = await Question.countDocuments();
        if (existingCount === 0) {
            await Question.insertMany([...verbalQuestions, ...academicQuestions]);
            console.log(`✅ Seeded ${verbalQuestions.length} verbal and ${academicQuestions.length} academic questions`);
        } else {
            console.log(`ℹ️  ${existingCount} questions already exist. Skipping seed.`);
        }

        console.log('\n🎉 Seed completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Seed error:', error);
        process.exit(1);
    }
}

seed();
