// 3D Portfolio JavaScript
class Portfolio3D {
    constructor() {
        this.currentRotation = 0;
        this.autoRotating = false;
        this.autoRotateInterval = null;
        this.screensContainer = document.querySelector('.screens-container');
        this.screens = document.querySelectorAll('.screen');
        
        // Only initialize if on main page with carousel
        if (this.screensContainer && this.screens.length > 0) {
            this.init();
        }
    }

    init() {
        this.setupEventListeners();
        this.updateScreenPositions();
        this.startAutoRotate();
    }

    setupEventListeners() {
        // Control buttons
        document.getElementById('rotate-left').addEventListener('click', () => {
            this.rotate(-72);
        });

        document.getElementById('rotate-right').addEventListener('click', () => {
            this.rotate(72);
        });

        document.getElementById('auto-rotate').addEventListener('click', () => {
            this.toggleAutoRotate();
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            // Don't interfere with chatbot input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }
            
            switch(e.key) {
                case 'ArrowLeft':
                    this.rotate(-72);
                    break;
                case 'ArrowRight':
                    this.rotate(72);
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleAutoRotate();
                    break;
            }
        });

        // Mouse drag rotation
        this.setupMouseDrag();

        // Touch support for mobile
        this.setupTouchSupport();

        // Screen hover effects
        this.setupScreenEffects();
    }

    rotate(degrees) {
        this.currentRotation += degrees;
        this.updateScreenPositions();
    }

    updateScreenPositions() {
        // Only rotate the container - CSS handles individual screen transforms
        this.screensContainer.style.transform = `rotateY(${this.currentRotation}deg)`;
    }

    startAutoRotate() {
        this.autoRotating = true;
        const animate = () => {
            if (!this.autoRotating) return;
            this.currentRotation += 0.3;
            this.updateScreenPositions();
            requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }

    toggleAutoRotate() {
        const button = document.getElementById('auto-rotate');
        
        if (this.autoRotating) {
            this.autoRotating = false;
            button.textContent = 'Auto Rotate';
            button.style.background = 'linear-gradient(135deg, rgba(255, 0, 64, 0.8), rgba(255, 0, 64, 0.4))';
        } else {
            this.autoRotating = true;
            button.textContent = 'Stop Rotate';
            button.style.background = 'linear-gradient(135deg, rgba(255, 100, 0, 0.8), rgba(255, 100, 0, 0.4))';
            this.startAutoRotate();
        }
    }

    setupMouseDrag() {
        let isDragging = false;
        let startX = 0;
        let startRotation = 0;

        this.screensContainer.addEventListener('mousedown', (e) => {
            isDragging = true;
            startX = e.clientX;
            startRotation = this.currentRotation;
            this.screensContainer.style.cursor = 'grabbing';
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            
            const deltaX = e.clientX - startX;
            const rotationDelta = deltaX * 0.3;
            this.currentRotation = startRotation + rotationDelta;
            this.updateScreenPositions();
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            this.screensContainer.style.cursor = 'grab';
        });
    }

    setupTouchSupport() {
        let touchStartX = 0;
        let startRotation = 0;

        this.screensContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
            startRotation = this.currentRotation;
        });

        this.screensContainer.addEventListener('touchmove', (e) => {
            const touchX = e.touches[0].clientX;
            const deltaX = touchX - touchStartX;
            const rotationDelta = deltaX * 0.3;
            this.currentRotation = startRotation + rotationDelta;
            this.updateScreenPositions();
            e.preventDefault();
        });
    }

    setupScreenEffects() {
        this.screens.forEach(screen => {
            screen.addEventListener('mouseenter', () => {
                if (!this.autoRotating) {
                    screen.style.transform += ' scale(1.05)';
                    screen.style.zIndex = '10';
                }
            });

            screen.addEventListener('mouseleave', () => {
                if (!this.autoRotating) {
                    this.updateScreenPositions();
                    screen.style.zIndex = '1';
                }
            });
        });
    }

    // Add screen shake effect on load
    addLoadEffect() {
        setTimeout(() => {
            this.screensContainer.style.transform = 'rotateY(0deg) scale(0.8)';
            setTimeout(() => {
                this.screensContainer.style.transform = 'rotateY(0deg) scale(1)';
            }, 300);
        }, 100);
    }
}

// Initialize the portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const portfolio = new Portfolio3D();
    
    // Add loading effect
    portfolio.addLoadEffect();
    
    // Add smooth scroll behavior
    document.querySelectorAll('.screen-content').forEach(content => {
        content.addEventListener('wheel', (e) => {
            e.stopPropagation();
        });
    });
});

// Add some additional visual effects
document.addEventListener('DOMContentLoaded', () => {
    // Create floating particles in the background
    const createFloatingParticle = () => {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = 'gold';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1';
        particle.style.boxShadow = '0 0 10px gold';
        
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 10;
        
        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';
        
        document.body.appendChild(particle);
        
        // Animate the particle
        let posY = startY;
        let posX = startX;
        const speed = 2 + Math.random() * 3;
        const wobble = Math.random() * 2 - 1;
        
        const animateParticle = () => {
            posY -= speed;
            posX += wobble;
            
            particle.style.top = posY + 'px';
            particle.style.left = posX + 'px';
            particle.style.opacity = Math.max(0, posY / window.innerHeight);
            
            if (posY > -10) {
                requestAnimationFrame(animateParticle);
            } else {
                particle.remove();
            }
        };
        
        requestAnimationFrame(animateParticle);
    };
    
    // Create particles periodically
    setInterval(createFloatingParticle, 500);
});

// Chatbot functionality - Ultra Smart Version
class Chatbot {
    constructor() {
        this.toggle = document.getElementById('chatbot-toggle');
        this.window = document.getElementById('chatbot-window');
        this.close = document.getElementById('chatbot-close');
        this.messages = document.getElementById('chatbot-messages');
        this.input = document.getElementById('chatbot-input');
        this.send = document.getElementById('chatbot-send');
        this.lastTopic = null;
        this.conversationHistory = [];
        
        this.responsePatterns = {
            // Personal Info about Sayed
            greetings: {
                patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'namaste', 'salam', 'yo', 'hola'],
                responses: [
                    'Hello! 👋 I\'m Jarvis, Sayed Shible Raza\'s AI assistant! How can I help you today?',
                    'Hi there! 😊 I\'m Jarvis, Sayed\'s assistant. Ask me anything about him or anything else!',
                    'Hey! I\'m Jarvis! Great to meet you! What would you like to know?'
                ],
                topic: 'greeting'
            },
            
            howAreYou: {
                patterns: ['how are you', 'how r u', 'how\'s it going', 'what\'s up', 'sup', 'how you doing'],
                responses: [
                    'I\'m doing fantastic! Thanks for asking! 😊 Ready to chat about Sayed or answer your questions!',
                    'I\'m great! Excited to help you learn about Sayed or discuss anything you\'d like!',
                    'All good here! 🌟 What can I help you with today?'
                ],
                topic: 'mood'
            },
            
            whoAreYou: {
                patterns: ['who are you', 'what are you', 'are you a bot', 'are you human', 'what is your name', 'your name', 'introduce yourself'],
                responses: [
                    'I\'m Jarvis! 🤖 Sayed\'s intelligent AI assistant. I can talk about Sayed\'s portfolio, answer general questions, or just chat!',
                    'I\'m Jarvis, a smart chatbot created for Sayed\'s portfolio. I know all about him and can discuss many topics!',
                    'I\'m Jarvis, Sayed Shible Raza\'s virtual assistant. Ask me anything about Sayed or anything else!'
                ],
                topic: 'identity'
            },
            
            aboutSayed: {
                patterns: ['about', 'who is sayed', 'tell me about sayed', 'sayed info', 'about sayed', 'who is he', 'tell me about yourself', 'introduce sayed'],
                responses: [
                    'Sayed Shible Raza is a second-year Computer Science student at NIST University with a CGPA of 8.2. 💻 He loves making websites and apps!',
                    'Sayed is a talented CS student at NIST University. He\'s in his second year with an 8.2 CGPA and passionate about software development! 🚀'
                ],
                topic: 'sayed'
            },
            
            fullName: {
                patterns: ['full name', 'complete name', 'what is your full name', 'his name'],
                responses: [
                    'His full name is Sayed Shible Raza. 😊',
                    'He is Sayed Shible Raza, a Computer Science student at NIST University.'
                ],
                topic: 'sayed'
            },
            
            university: {
                patterns: ['university', 'college', 'institution', 'which university', 'where does he study', 'nist', 'which college'],
                responses: [
                    'Sayed studies at NIST University. 🎓 He\'s doing his B.Tech in Computer Science there!',
                    'Sayed is a student at NIST University, pursuing Computer Science Engineering.'
                ],
                topic: 'education'
            },
            
            year: {
                patterns: ['which year', 'what year', 'year of study', 'current year', 'second year', '2nd year'],
                responses: [
                    'Sayed is currently in his second year of B.Tech. 📚 He started in 2024 and will graduate in 2028!',
                    'He\'s a second-year Computer Science student at NIST University.'
                ],
                topic: 'education'
            },
            
            cgpa: {
                patterns: ['cgpa', 'grades', 'marks', 'gpa', 'score', 'percentage', 'how are his grades'],
                responses: [
                    'Sayed has an impressive CGPA of 8.2 out of 10! 🌟 He\'s been performing consistently well!',
                    'His current CGPA is 8.2. He maintains excellent academic performance! 📖'
                ],
                topic: 'education'
            },
            
            graduation: {
                patterns: ['graduation', 'when will he graduate', 'pass out', 'complete degree', 'graduating year'],
                responses: [
                    'Sayed will graduate in 2028 with his B.Tech degree in Computer Science! 🎓',
                    'He started in 2024 and will complete his B.Tech in Computer Science in 2028.'
                ],
                topic: 'education'
            },
            
            // Skills
            skills: {
                patterns: ['skills', 'what can he do', 'tech stack', 'technologies', 'coding', 'programming', 'languages', 'what does he know'],
                responses: [
                    'Sayed knows C, C++, Python, and Java! 💪 He also uses VS Code, AutoCAD, MATLAB, and Git. Plus soft skills like problem solving, teamwork, communication, and leadership!',
                    'Sayed\'s skills: Programming (C, C++, Python, Java), Tools (VS Code, AutoCAD, MATLAB, Git), Soft Skills (Problem Solving, Teamwork, Leadership, Communication, Time Management, Critical Thinking, Creativity, Adaptability). 🎯'
                ],
                topic: 'skills'
            },
            
            programming: {
                patterns: ['programming languages', 'code', 'which languages', 'c++', 'python', 'java', 'c language'],
                responses: [
                    'Sayed knows C, C++, Python, and Java! 💻 He\'s skilled in all four and uses them for different projects.',
                    'He can code in C, C++, Python, and Java with good proficiency.'
                ],
                topic: 'skills'
            },
            
            tools: {
                patterns: ['tools', 'software', 'vs code', 'autocad', 'matlab', 'git', 'technologies used'],
                responses: [
                    'Sayed uses VS Code for coding, AutoCAD for design, MATLAB for technical computing, and Git (basic level) for version control. 🛠️',
                    'His toolkit includes VS Code, AutoCAD, MATLAB, and he has basic knowledge of Git.'
                ],
                topic: 'skills'
            },
            
            softSkills: {
                patterns: ['soft skills', 'personal skills', 'communication', 'teamwork', 'leadership', 'problem solving'],
                responses: [
                    'Sayed has excellent soft skills! ✨ Problem Solving, Teamwork, Time Management, Adaptability, Communication, Critical Thinking, Leadership, and Creativity.',
                    'He\'s great at Problem Solving, Teamwork, Communication, Leadership, Time Management, Critical Thinking, and very Adaptable and Creative! 🤝'
                ],
                topic: 'skills'
            },
            
            // Projects
            projects: {
                patterns: ['projects', 'work', 'portfolio', 'what has he made', 'experience', 'apps', 'websites', 'what has he built'],
                responses: [
                    'Sayed is working on exciting projects! 🚀 Mobile Applications, Web Development, Machine Learning models, Game Development, and System Tools. This 3D portfolio itself showcases his skills!',
                    'He\'s developing mobile apps, web projects, ML models, games, and system utilities. They\'ll be showcased soon! 🌟'
                ],
                topic: 'projects'
            },
            
            mobileApps: {
                patterns: ['mobile app', 'android', 'ios', 'app development'],
                responses: [
                    'Sayed is working on Mobile Application projects! 📱 They\'ll be available on the Projects page soon.',
                    'Mobile app development is one of Sayed\'s current focus areas. Stay tuned!'
                ],
                topic: 'projects'
            },
            
            webProjects: {
                patterns: ['web projects', 'website', 'web development', 'frontend', 'backend'],
                responses: [
                    'Sayed is building Web Development projects! 🌐 This portfolio is a perfect example of his web skills!',
                    'He creates websites and web applications. More projects coming soon!'
                ],
                topic: 'projects'
            },
            
            ml: {
                patterns: ['machine learning', 'ml', 'ai', 'artificial intelligence', 'data science'],
                responses: [
                    'Sayed is learning Machine Learning and AI! 🤖 He\'s working on ML models.',
                    'Machine Learning is one of Sayed\'s interests. He\'s developing ML models!'
                ],
                topic: 'projects'
            },
            
            games: {
                patterns: ['game', 'games', 'game development', 'gaming'],
                responses: [
                    'Sayed is working on Game Development projects! 🎮 Stay tuned for his games!',
                    'Game development is one of the exciting areas Sayed is exploring!'
                ],
                topic: 'projects'
            },
            
            // Contact
            contact: {
                patterns: ['contact', 'email', 'reach', 'message', 'linkedin', 'connect', 'hire', 'how to contact'],
                responses: [
                    'Contact Sayed: 📧 sayed.shible@example.com | 💼 linkedin.com/in/sayedshible | 💻 github.com/sayedshible. Open to internships and collaborations!',
                    'Reach him at: sayed.shible@example.com, LinkedIn: linkedin.com/in/sayedshible, GitHub: github.com/sayedshible. Available for opportunities! 🤝'
                ],
                topic: 'contact'
            },
            
            email: {
                patterns: ['email address', 'mail', 'send email', 'what is his email'],
                responses: [
                    'Sayed\'s email: sayed.shible@example.com 📧 Reach out anytime!',
                    'Email him at sayed.shible@example.com'
                ],
                topic: 'contact'
            },
            
            linkedin: {
                patterns: ['linkedin profile', 'linkedin url', 'professional network'],
                responses: [
                    'Sayed\'s LinkedIn: linkedin.com/in/sayedshible 💼 Connect with him!',
                    'Find him on LinkedIn at linkedin.com/in/sayedshible'
                ],
                topic: 'contact'
            },
            
            github: {
                patterns: ['github', 'code repository', 'source code', 'git profile'],
                responses: [
                    'Sayed\'s GitHub: github.com/sayedshible 💻 Check out his code!',
                    'Find him on GitHub at github.com/sayedshible'
                ],
                topic: 'contact'
            },
            
            opportunities: {
                patterns: ['opportunities', 'internship', 'job', 'hire', 'freelance', 'work with him', 'collaboration', 'available'],
                responses: [
                    'Sayed is available! 🟢 Open to internships, freelance projects, and collaborative work. Reach out!',
                    'Yes! He\'s available for internships, freelance projects, and collaboration. Contact him!'
                ],
                topic: 'work'
            },
            
            // Personality & Interests
            passion: {
                patterns: ['passion', 'hobby', 'interest', 'what does he like', 'free time', 'enjoy'],
                responses: [
                    'Sayed is passionate about software development! 💻 He loves building websites, apps, and learning new technologies!',
                    'He loves coding, making websites, apps, and exploring new tech! Always eager to learn and build cool things!'
                ],
                topic: 'interests'
            },
            
            location: {
                patterns: ['where is he from', 'location', 'city', 'place', 'country', 'hometown'],
                responses: [
                    'Sayed is studying at NIST University. Contact him online for more details!',
                    'He\'s currently based at NIST University for his studies.'
                ],
                topic: 'personal'
            },
            
            age: {
                patterns: ['how old is he', 'age', 'when was he born', 'birthday'],
                responses: [
                    'Sayed is a second-year college student, likely around 19-20 years old. He started college in 2024!',
                    'He started his B.Tech in 2024, so he\'s probably in his late teens or early twenties. 😊'
                ],
                topic: 'personal'
            },
            
            // General Knowledge Topics
            whatIsPortfolio: {
                patterns: ['what is a portfolio', 'portfolio meaning', 'why portfolio'],
                responses: [
                    'A portfolio is a collection of work that showcases someone\'s skills and projects! Sayed\'s portfolio displays his web development skills and projects.',
                    'A portfolio shows off your best work. Sayed created this 3D portfolio to demonstrate his technical abilities!'
                ],
                topic: 'general'
            },
            
            whatIsCoding: {
                patterns: ['what is coding', 'what is programming', 'why learn coding'],
                responses: [
                    'Coding is writing instructions for computers to follow! Sayed learned coding to build apps, websites, and solve problems.',
                    'Programming is how we tell computers what to do. Sayed codes in C, C++, Python, and Java to create amazing things!'
                ],
                topic: 'general'
            },
            
            computerScience: {
                patterns: ['what is computer science', 'what is cs', 'why computer science'],
                responses: [
                    'Computer Science is the study of computers and computing! Sayed chose CS because he loves technology and wants to build innovative solutions.',
                    'CS covers programming, algorithms, data structures, and more. Sayed is passionate about using CS to create helpful applications!'
                ],
                topic: 'general'
            },
            
            webDevelopment: {
                patterns: ['what is web development', 'how to build websites', 'frontend backend'],
                responses: [
                    'Web development is creating websites and web applications! Sayed built this 3D portfolio using HTML, CSS, and JavaScript.',
                    'It involves frontend (what users see) and backend (server-side). Sayed is skilled in both and loves creating interactive websites!'
                ],
                topic: 'general'
            },
            
            artificialIntelligence: {
                patterns: ['what is ai', 'what is artificial intelligence', 'future of ai'],
                responses: [
                    'AI is when machines can learn and make decisions like humans! Sayed is learning ML and AI to build smarter applications.',
                    'Artificial Intelligence is transforming our world. Sayed is excited to be part of this revolution with his ML projects!'
                ],
                topic: 'general'
            },
            
            machineLearning: {
                patterns: ['what is machine learning', 'what is ml', 'how does ml work'],
                responses: [
                    'Machine Learning is when computers learn from data without being explicitly programmed! Sayed is building ML models as part of his learning.',
                    'ML allows computers to recognize patterns and make predictions. Sayed finds this fascinating and is developing ML skills!'
                ],
                topic: 'general'
            },
            
            careerAdvice: {
                patterns: ['career advice', 'how to get job', 'how to learn coding', 'tips for students'],
                responses: [
                    'Best advice: Build projects, practice consistently, and never stop learning! Sayed follows this by creating this portfolio and working on multiple projects.',
                    'Learn by doing! Sayed\'s approach: study hard (8.2 CGPA), build projects (this portfolio, apps), and stay curious about new tech!'
                ],
                topic: 'advice'
            },
            
            learningTips: {
                patterns: ['how to learn programming', 'best way to learn coding', 'learning tips'],
                responses: [
                    'Practice daily, build projects, and don\'t fear mistakes! Sayed improved his CGPA to 8.2 by consistent effort and building real projects.',
                    'Start small, stay consistent, and apply what you learn. Sayed began with basics and now works on complex projects like ML models!'
                ],
                topic: 'advice'
            },
            
            // Technology Questions
            whatIsPython: {
                patterns: ['what is python', 'why python', 'python vs java'],
                responses: [
                    'Python is a powerful, easy-to-learn programming language! Sayed knows Python and uses it for various projects including ML work.',
                    'Python is great for beginners and experts alike. Sayed uses it alongside C, C++, and Java for different project needs!'
                ],
                topic: 'tech'
            },
            
            whatIsJavaScript: {
                patterns: ['what is javascript', 'what is js', 'why javascript'],
                responses: [
                    'JavaScript makes websites interactive! Sayed used JavaScript to create this 3D rotating carousel in his portfolio.',
                    'JS is essential for web development. Sayed uses it to add cool effects and functionality to his web projects!'
                ],
                topic: 'tech'
            },
            
            whatIsReact: {
                patterns: ['what is react', 'react js', 'frontend frameworks'],
                responses: [
                    'React is a popular JavaScript library for building user interfaces! Sayed is skilled in React and uses it for modern web apps.',
                    'React helps build fast, interactive web apps. Sayed includes React in his toolkit alongside other technologies!'
                ],
                topic: 'tech'
            },
            
            versionControl: {
                patterns: ['what is git', 'what is github', 'version control'],
                responses: [
                    'Git tracks code changes and GitHub hosts code online! Sayed has basic Git knowledge and uses GitHub at github.com/sayedshible.',
                    'Version control is essential for developers. Sayed is building his Git skills to collaborate on bigger projects!'
                ],
                topic: 'tech'
            },
            
            // Fun & Casual
            jokes: {
                patterns: ['tell me a joke', 'joke', 'funny', 'make me laugh', 'humor'],
                responses: [
                    'Why do programmers prefer dark mode? Because light attracts bugs! 🐛😄',
                    'Why did the developer go broke? Because he used up all his cache! 💰😂',
                    'How many programmers does it take to change a light bulb? None, that\'s a hardware problem! 💡😄'
                ],
                topic: 'fun'
            },
            
            motivation: {
                patterns: ['motivate me', 'inspire me', 'feeling down', 'need motivation', 'quote'],
                responses: [
                    'Remember: Every expert was once a beginner! Sayed started learning and now has an 8.2 CGPA. Keep going! 💪',
                    '"The only way to do great work is to love what you do." Sayed loves coding and it shows in his projects! 🌟',
                    'Don\'t give up! Sayed built this amazing portfolio through persistence. You can achieve your goals too! 🚀'
                ],
                topic: 'fun'
            },
            
            funFacts: {
                patterns: ['fun fact', 'tell me something interesting', 'did you know', 'random fact'],
                responses: [
                    'Fun fact: The first computer bug was an actual moth found in a computer in 1947! 🦋',
                    'Did you know? Sayed built this entire 3D portfolio from scratch! That\'s impressive coding skills!',
                    'Interesting: There are over 700 programming languages in the world! Sayed knows 4 of them and is learning more!'
                ],
                topic: 'fun'
            },
            
            // Casual Conversations
            thanks: {
                patterns: ['thank', 'thanks', 'thank you', 'ty', 'grateful', 'appreciate', 'thx'],
                responses: [
                    'You\'re very welcome! 😊 Happy to help anytime!',
                    'My pleasure! Glad I could assist! Let me know if you need anything else! 👍',
                    'No problem at all! Always here to chat! 🌟'
                ],
                topic: 'gratitude'
            },
            
            goodbye: {
                patterns: ['bye', 'goodbye', 'see you', 'cya', 'later', 'talk to you later', 'ttyl', 'good night'],
                responses: [
                    'Goodbye! 👋 Thanks for visiting Sayed\'s portfolio! Have a wonderful day!',
                    'See you later! 😊 Feel free to come back anytime! Take care!',
                    'Bye for now! Hope you learned something cool about Sayed! 🌟'
                ],
                topic: 'farewell'
            },
            
            sorry: {
                patterns: ['sorry', 'apologize', 'my bad', 'oops'],
                responses: [
                    'No worries at all! 😊 No need to apologize!',
                    'It\'s all good! Happens to everyone! 👍',
                    'Don\'t worry about it! Let\'s keep chatting! 🌟'
                ],
                topic: 'apology'
            },
            
            yesNo: {
                patterns: ['yes', 'yeah', 'yep', 'sure', 'ok', 'okay', 'no', 'nah', 'nope'],
                responses: [
                    'Got it! 👍 What else would you like to know?',
                    'Alright! What can I help you with next?',
                    'Cool! Any other questions? 😊'
                ],
                topic: 'confirmation'
            },
            
            // Time & Weather
            time: {
                patterns: ['what time is it', 'current time', 'time now'],
                responses: [
                    'I don\'t have access to real-time data, but you can check your device! Or better yet, ask me about Sayed! 😊',
                    'Sorry, I can\'t check the time, but I can tell you all about Sayed\'s skills and projects anytime!'
                ],
                topic: 'general'
            },
            
            weather: {
                patterns: ['weather', 'how is the weather', 'is it raining'],
                responses: [
                    'I can\'t check the weather, but I hope it\'s nice where you are! ☀️ Want to learn about Sayed instead?',
                    'No weather data here, but I have plenty of info about Sayed\'s portfolio! 🌤️'
                ],
                topic: 'general'
            },
            
            // Help
            help: {
                patterns: ['help', 'what can you do', 'what do you know', 'questions', 'assist', 'what can i ask', 'commands'],
                responses: [
                    'I can tell you about: Sayed\'s education (NIST, 8.2 CGPA), skills (C, C++, Python, Java), projects (mobile apps, web, ML), contact info, OR answer general questions about coding, tech, and more! What interests you? 🤔',
                    'Ask me anything! Sayed\'s background, programming tips, tech explanations, jokes, motivation, or just chat! I\'m here! 💡'
                ],
                topic: 'help'
            },
            
            nice: {
                patterns: ['nice', 'cool', 'awesome', 'great', 'amazing', 'wow', 'impressive', 'good', 'excellent', 'fantastic'],
                responses: [
                    'Thank you so much! 😊 Sayed will be thrilled to hear that!',
                    'Glad you think so! 🎉 Sayed put lots of effort into this portfolio!',
                    'Appreciate it! 🌟 Is there anything specific you liked?'
                ],
                topic: 'compliment'
            },
            
            bad: {
                patterns: ['bad', 'terrible', 'awful', 'hate', 'dont like', 'sucks', 'worst'],
                responses: [
                    'I\'m sorry to hear that! 😔 What could be better? I\'d love feedback to help improve!',
                    'Oh no! What didn\'t you like? I\'m always learning and want to improve!',
                    'Thanks for the honesty! What would you suggest to make it better? 🤔'
                ],
                topic: 'feedback'
            },
            
            // Default topic catchers
            compare: {
                patterns: ['better', 'worse', 'compare', 'vs', 'versus', 'difference between'],
                responses: [
                    'That\'s an interesting comparison! Sayed loves learning about different technologies and approaches in his CS studies!',
                    'Comparisons help us learn! Sayed explores different tools and languages to find the best solutions for his projects!'
                ],
                topic: 'general'
            },
            
            future: {
                patterns: ['future', 'what next', 'plans', 'goals', 'dreams', 'ambition'],
                responses: [
                    'Sayed\'s future goals: Complete his B.Tech with great grades, build amazing projects, and land a great tech job! 🚀',
                    'Sayed plans to graduate in 2028, keep building projects, and grow as a software developer! Exciting times ahead!'
                ],
                topic: 'future'
            },
            
            // More general catchers
            why: {
                patterns: ['why', 'how come', 'reason'],
                responses: [
                    'Great question! Sayed chose CS because he loves creating things with technology and solving problems!',
                    'There are many reasons! Sayed is passionate about tech and wants to build solutions that help people!'
                ],
                topic: 'general'
            },
            
            how: {
                patterns: ['how', 'how to', 'how do', 'steps', 'process'],
                responses: [
                    'Practice and persistence! Sayed improved by studying consistently, building projects like this portfolio, and never giving up!',
                    'Start small, stay consistent! Sayed\'s method: Learn daily, apply knowledge through projects, and keep improving!'
                ],
                topic: 'general'
            },
            
            what: {
                patterns: ['what', 'whats', 'what is'],
                responses: [
                    'Good question! I\'m not sure about that specific topic, but I can tell you about Sayed\'s skills in coding, his projects, or education!',
                    'Hmm, let me think! I know lots about Sayed - his CGPA is 8.2, he knows 4 programming languages, and he\'s building cool projects!'
                ],
                topic: 'general'
            },
            
            who: {
                patterns: ['who', 'whose'],
                responses: [
                    'I\'m Sayed\'s AI assistant! Sayed Shible Raza is a CS student at NIST with 8.2 CGPA. Tell me what you want to know about him!',
                    'Sayed Shible Raza is the talented developer who created this portfolio! Second-year CS student, skilled programmer, and project builder!'
                ],
                topic: 'general'
            },
            
            where: {
                patterns: ['where', 'which place', 'location'],
                responses: [
                    'Sayed is at NIST University for his B.Tech! You can connect with him online through his portfolio contact page!',
                    'Sayed studies at NIST University. His location for studies, but you can reach him anywhere via email or LinkedIn!'
                ],
                topic: 'general'
            },
            
            when: {
                patterns: ['when', 'what time', 'date'],
                responses: [
                    'Sayed started his B.Tech in 2024 and will graduate in 2028! Perfect timing to start his tech career!',
                    'Timeline: Started college in 2024, currently second year, graduating 2028. Sayed is making the most of every year!'
                ],
                topic: 'general'
            },
            
            // Even more catch-all patterns
            work: {
                patterns: ['work', 'working', 'job', 'company', 'office', 'employer', 'employee'],
                responses: [
                    'Sayed is currently focused on his studies and building projects! He\'s open to internships and work opportunities after gaining more experience!',
                    'Right now, Sayed is a student building his skills through projects. He\'s preparing for a great tech career after graduation!'
                ],
                topic: 'work'
            },
            
            money: {
                patterns: ['money', 'salary', 'pay', 'income', 'rich', 'expensive', 'cheap', 'cost', 'price', 'earn'],
                responses: [
                    'Sayed is focused on learning and building skills right now! The tech industry offers great opportunities for CS graduates!',
                    'Sayed is investing in his education and skills now, which will pay off in his future tech career! Smart investment!'
                ],
                topic: 'general'
            },
            
            love: {
                patterns: ['love', 'like', 'favorite', 'best', 'enjoy', 'prefer'],
                responses: [
                    'Sayed loves coding and building things! His favorite activity is creating new projects and learning technologies!',
                    'Sayed really enjoys software development! He also likes sharing his work through this portfolio!'
                ],
                topic: 'interests'
            },
            
            hate: {
                patterns: ['hate', 'dislike', 'worst', 'bad', 'annoying', 'frustrating'],
                responses: [
                    'Sayed believes in focusing on the positive! He loves solving coding challenges and turning problems into solutions!',
                    'When things get tough, Sayed keeps learning! That\'s how he built this amazing portfolio despite challenges!'
                ],
                topic: 'interests'
            },
            
            friends: {
                patterns: ['friends', 'friend', 'social', 'network', 'people', 'team'],
                responses: [
                    'Sayed values teamwork! His soft skills include communication and collaboration - essential for any developer!',
                    'Sayed works well with others! Teamwork is one of his key strengths listed in his skills!'
                ],
                topic: 'personal'
            },
            
            family: {
                patterns: ['family', 'parents', 'mother', 'father', 'siblings', 'brother', 'sister', 'home'],
                responses: [
                    'Sayed keeps his personal life private, but he\'s focused on his studies and building a great future!',
                    'Sayed is dedicated to his education at NIST. His family supports his tech journey!'
                ],
                topic: 'personal'
            },
            
            food: {
                patterns: ['food', 'eat', 'hungry', 'restaurant', 'cooking', 'meal', 'lunch', 'dinner', 'breakfast'],
                responses: [
                    'I don\'t know Sayed\'s food preferences, but I bet he fuels up with good food before coding sessions! 🍕',
                    'Food gives energy for coding! Sayed probably enjoys good meals while working on his projects!'
                ],
                topic: 'casual'
            },
            
            music: {
                patterns: ['music', 'song', 'listen', 'playlist', 'artist', 'band', 'singing'],
                responses: [
                    'Many coders listen to music while programming! It helps focus. Sayed might have a coding playlist! 🎵',
                    'Music and coding go well together! I wonder what Sayed listens to while building his projects?'
                ],
                topic: 'casual'
            },
            
            sports: {
                patterns: ['sports', 'game', 'football', 'cricket', 'basketball', 'exercise', 'gym', 'fitness', 'workout'],
                responses: [
                    'Staying active is important! Sayed focuses on mental exercise through coding and problem-solving! 💪',
                    'Physical fitness and mental fitness both matter! Sayed\'s brain gets a workout through his CS studies!'
                ],
                topic: 'casual'
            },
            
            movies: {
                patterns: ['movie', 'film', 'cinema', 'netflix', 'watch', 'series', 'tv', 'show'],
                responses: [
                    'Everyone needs downtime! Sayed probably enjoys movies when taking breaks from coding projects! 🎬',
                    'Movies are great for relaxation! Sayed balances his tech work with some entertainment, I\'m sure!'
                ],
                topic: 'casual'
            },
            
            books: {
                patterns: ['book', 'read', 'reading', 'novel', 'author', 'literature', 'study material'],
                responses: [
                    'Sayed reads a lot - textbooks for his B.Tech, coding documentation, and tech articles! 📚',
                    'Reading is essential for learning! Sayed studies CS materials to maintain his 8.2 CGPA!'
                ],
                topic: 'casual'
            },
            
            travel: {
                patterns: ['travel', 'trip', 'vacation', 'visit', 'tour', 'holiday', 'explore', 'place to visit'],
                responses: [
                    'Sayed is currently focused on his studies at NIST University! Maybe he\'ll travel for tech conferences in the future! ✈️',
                    'Travel broadens horizons! Sayed is exploring the world of technology through his CS studies right now!'
                ],
                topic: 'casual'
            },
            
            health: {
                patterns: ['health', 'sick', 'doctor', 'medicine', 'wellness', 'mental health', 'stress'],
                responses: [
                    'Health is wealth! Sayed balances his studies with self-care. Managing stress is important for students!',
                    'Taking care of yourself is crucial! Sayed knows that good health supports good grades and good coding!'
                ],
                topic: 'general'
            },
            
            sleep: {
                patterns: ['sleep', 'tired', 'exhausted', 'rest', 'nap', 'bed', 'awake', 'night'],
                responses: [
                    'Good sleep is important for learning! Sayed probably codes during day and rests well at night to maintain that 8.2 CGPA! 😴',
                    'Rest is essential! Even the best coders need sleep to recharge their brains for more problem-solving!'
                ],
                topic: 'casual'
            },
            
            // Tech industry
            industry: {
                patterns: ['tech industry', 'software industry', 'it sector', 'tech companies', 'google', 'microsoft', 'amazon', 'startup'],
                responses: [
                    'The tech industry is booming! Sayed is preparing for it with his CS degree and practical projects. Great future ahead!',
                    'Tech companies love skilled developers! Sayed is building the skills (coding, projects, soft skills) that top companies want!'
                ],
                topic: 'career'
            },
            
            internship: {
                patterns: ['internship', 'intern', 'training', 'experience', 'learn on job', 'real world'],
                responses: [
                    'Internships are crucial! Sayed is open to internship opportunities to gain real-world experience alongside his studies!',
                    'Sayed is looking for internships to apply his classroom learning (8.2 CGPA) to actual industry projects!'
                ],
                topic: 'career'
            },
            
            startup: {
                patterns: ['startup', 'business', 'entrepreneur', 'founder', 'company', 'launch'],
                responses: [
                    'Startups need versatile developers! Sayed\'s diverse skills (4 languages, multiple tools) make him perfect for startup environments!',
                    'Sayed is building entrepreneurial skills through his projects. Who knows, he might start his own tech company someday!'
                ],
                topic: 'career'
            },
            
            // More topic catchers
            math: {
                patterns: ['math', 'mathematics', 'calculation', 'formula', 'equation', 'algebra', 'calculus', 'numbers'],
                responses: [
                    'Math is fundamental to CS! Sayed uses math in algorithms, data structures, and problem-solving daily!',
                    'Computer Science requires strong math skills. Sayed\'s 8.2 CGPA shows he handles the mathematical side well!'
                ],
                topic: 'academic'
            },
            
            science: {
                patterns: ['science', 'physics', 'chemistry', 'biology', 'scientific', 'experiment', 'research'],
                responses: [
                    'Computer Science is a science! Sayed applies scientific thinking to solve problems and build solutions!',
                    'Science and technology go hand in hand. Sayed\'s CS studies blend scientific principles with practical coding!'
                ],
                topic: 'academic'
            },
            
            english: {
                patterns: ['english', 'language', 'grammar', 'vocabulary', 'speaking', 'writing', 'communication'],
                responses: [
                    'Communication is key! Sayed\'s soft skills include communication - essential for any developer working in teams!',
                    'Good English helps in tech careers! Sayed\'s communication skills complement his technical abilities!'
                ],
                topic: 'skills'
            },
            
            exam: {
                patterns: ['exam', 'test', 'quiz', 'midterm', 'final', 'semester', 'grade', 'marks', 'pass', 'fail', 'study'],
                responses: [
                    'Exams test your knowledge! Sayed maintains an 8.2 CGPA, so he\'s doing well on his CS exams! 📖',
                    'Study consistently like Sayed! His good grades show that regular preparation pays off!'
                ],
                topic: 'academic'
            },
            
            assignment: {
                patterns: ['assignment', 'homework', 'project work', 'lab', 'practical', 'submission'],
                responses: [
                    'Assignments build skills! Sayed\'s projects (like this portfolio) are essentially advanced assignments that showcase real abilities!',
                    'Sayed takes assignments seriously - it shows in his 8.2 CGPA and impressive project portfolio!'
                ],
                topic: 'academic'
            },
            
            teacher: {
                patterns: ['teacher', 'professor', 'lecturer', 'faculty', 'mentor', 'guide'],
                responses: [
                    'Good teachers make a difference! Sayed is learning from experienced faculty at NIST University!',
                    'Mentors help growth! Sayed benefits from guidance at NIST as he builds his tech career!'
                ],
                topic: 'academic'
            },
            
            // Life advice
            stress: {
                patterns: ['stress', 'anxiety', 'worried', 'nervous', 'pressure', 'tension', 'overwhelmed'],
                responses: [
                    'Take a deep breath! Sayed manages stress by breaking problems into smaller parts - just like coding! You\'ve got this! 💪',
                    'Stress happens to everyone. Sayed focuses on one task at a time. Try that approach - it works!'
                ],
                topic: 'advice'
            },
            
            confidence: {
                patterns: ['confidence', 'scared', 'afraid', 'nervous', 'doubt', 'insecure', 'believe'],
                responses: [
                    'Believe in yourself! Sayed started as a beginner too. Now look at his portfolio and 8.2 CGPA! You can grow too!',
                    'Confidence comes from practice. Sayed built his confidence through projects. Start small and grow!'
                ],
                topic: 'advice'
            },
            
            failure: {
                patterns: ['failure', 'fail', 'mistake', 'wrong', 'error', 'lost', 'defeat', 'give up'],
                responses: [
                    'Failures are lessons! Sayed debugs code daily - each error teaches something. Keep going! 🚀',
                    'Don\'t fear failure! Sayed\'s 8.2 CGPA came from learning from mistakes. Every expert was once a beginner!'
                ],
                topic: 'advice'
            },
            
            success: {
                patterns: ['success', 'win', 'achieve', 'accomplish', 'goal', 'victory', 'proud'],
                responses: [
                    'Success comes from persistence! Sayed\'s achievements (8.2 CGPA, this portfolio) came from consistent effort!',
                    'Celebrate your wins! Sayed is proud of his progress. You should celebrate your successes too! 🎉'
                ],
                topic: 'advice'
            }
        };
        
        this.smartFallbacks = [
            'That\'s an interesting question! 🤔 While I\'m focused on Sayed\'s portfolio, I can tell you he\'s a quick learner who loves exploring new topics like this!',
            'Hmm, let me connect that to Sayed! He\'s curious about many subjects while studying CS at NIST. What specifically interests you?',
            'Good question! Sayed believes in continuous learning. While I specialize in his portfolio, he\'s probably researching topics like this too! 📚',
            'Interesting! Sayed\'s approach to learning: stay curious and keep exploring. Want to know more about his skills or projects instead?',
            'I\'m designed to showcase Sayed\'s work, but your question shows curiosity! Sayed values that trait - it\'s how he learned 4 programming languages!',
            'That\'s beyond my current knowledge, but Sayed faces new challenges daily in his CS studies! Want to hear about how he tackles new problems?',
            'You\'ve stumped me there! 😅 But that\'s okay - Sayed gets stuck on coding problems too, then figures them out through persistence!',
            'I don\'t have info on that specific topic, but I can share that Sayed loves learning new things at NIST University. What about his education interests you?'
        ];
        
        this.init();
    }
    
    init() {
        this.toggle.addEventListener('click', () => this.openChat());
        this.close.addEventListener('click', () => this.closeChat());
        this.send.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }
    
    openChat() {
        this.window.classList.add('active');
        this.toggle.style.display = 'none';
        this.input.focus();
    }
    
    closeChat() {
        this.window.classList.remove('active');
        this.toggle.style.display = 'flex';
    }
    
    sendMessage() {
        const message = this.input.value.trim();
        if (!message) return;
        
        this.addMessage(message, 'user');
        this.input.value = '';
        
        setTimeout(() => {
            const response = this.getSmartResponse(message.toLowerCase());
            this.addMessage(response, 'bot');
        }, 600);
    }
    
    addMessage(text, sender) {
        const div = document.createElement('div');
        div.className = `message ${sender}-message`;
        div.textContent = text;
        this.messages.appendChild(div);
        this.messages.scrollTop = this.messages.scrollHeight;
    }
    
    // Fuzzy matching for typos
    calculateSimilarity(str1, str2) {
        const longer = str1.length > str2.length ? str1 : str2;
        const shorter = str1.length > str2.length ? str2 : str1;
        
        if (longer.length === 0) return 1.0;
        
        const costs = [];
        for (let i = 0; i <= shorter.length; i++) {
            let lastValue = i;
            for (let j = 0; j <= longer.length; j++) {
                if (i === 0) {
                    costs[j] = j;
                } else if (j > 0) {
                    let newValue = costs[j - 1];
                    if (shorter[i - 1] !== longer[j - 1]) {
                        newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                    }
                    costs[j - 1] = lastValue;
                    lastValue = newValue;
                }
            }
            if (i > 0) costs[longer.length] = lastValue;
        }
        return (longer.length - costs[longer.length]) / longer.length;
    }
    
    getSmartResponse(message) {
        // Store in conversation history
        this.conversationHistory.push(message);
        if (this.conversationHistory.length > 5) {
            this.conversationHistory.shift();
        }
        
        // Check for exact matches first
        for (let category in this.responsePatterns) {
            const categoryData = this.responsePatterns[category];
            for (let pattern of categoryData.patterns) {
                if (message.includes(pattern)) {
                    this.lastTopic = categoryData.topic;
                    const responses = categoryData.responses;
                    return responses[Math.floor(Math.random() * responses.length)];
                }
            }
        }
        
        // Try fuzzy matching for typos
        for (let category in this.responsePatterns) {
            const categoryData = this.responsePatterns[category];
            for (let pattern of categoryData.patterns) {
                // Check if message words are similar to pattern
                const messageWords = message.split(' ');
                for (let word of messageWords) {
                    if (word.length > 3) {
                        const similarity = this.calculateSimilarity(word, pattern);
                        if (similarity > 0.7) {
                            this.lastTopic = categoryData.topic;
                            const responses = categoryData.responses;
                            return responses[Math.floor(Math.random() * responses.length)];
                        }
                    }
                }
            }
        }
        
        // Context-aware responses based on last topic
        if (this.lastTopic) {
            if (this.lastTopic === 'education') {
                return 'We were talking about Sayed\'s education! He\'s at NIST University with an 8.2 CGPA. What else would you like to know about his studies?';
            } else if (this.lastTopic === 'skills') {
                return 'We were discussing Sayed\'s skills! He knows C, C++, Python, Java, and uses VS Code, AutoCAD, MATLAB. What specific skill interests you?';
            } else if (this.lastTopic === 'projects') {
                return 'You asked about Sayed\'s projects earlier! He\'s working on mobile apps, web projects, ML models, and games. Which one interests you?';
            }
        }
        
        // Smart fallbacks that try to relate to Sayed
        const randomFallback = Math.floor(Math.random() * this.smartFallbacks.length);
        return this.smartFallbacks[randomFallback];
    }
}

// Initialize chatbot when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize portfolio only on main page
    if (document.querySelector('.screens-container')) {
        new Portfolio3D();
    }
    
    // Initialize chatbot on all pages
    const chatbotToggle = document.getElementById('chatbot-toggle');
    if (chatbotToggle) {
        new Chatbot();
    }
});
