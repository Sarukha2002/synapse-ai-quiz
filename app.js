/* ==========================================================================
   SYNAPSE // CONCEPT ENGINE & INTERACTION LOGIC
   ========================================================================== */

// 1. Concept Database
const aiConcepts = [
    // --- BEGINNER CONCEPTS ---
    {
        id: "ml-basics",
        difficulty: "beginner",
        title: "Machine Learning (ML)",
        explanation: "Teaching computers to learn from historical data and improve over time without being explicitly programmed. Instead of writing rigid, step-by-step rules, developers feed the algorithm thousands of examples, allowing it to discover underlying mathematical patterns and make predictions on new, unseen data.",
        examples: [
            "Spam detection algorithms filtering out unsolicited emails based on key phrases.",
            "Movie and music recommendations on platforms like Netflix or Spotify.",
            "Predicting home market values based on size, location, and past sales data."
        ],
        questions: [
            {
                text: "How does Machine Learning primarily differ from traditional programming?",
                options: [
                    "Traditional programming requires a human operator, while ML runs entirely on solar power.",
                    "Instead of writing explicit logical rules, ML models automatically discover rules and patterns from input data.",
                    "ML algorithms only work with images, whereas traditional programming is text-only.",
                    "ML requires computers to be physically connected to biological brains to function."
                ],
                correctIndex: 1
            },
            {
                text: "Which of the following is a common real-world application of machine learning?",
                options: [
                    "Writing a document using a traditional word processor software.",
                    "Running a calculator application to add two numbers.",
                    "A streaming application suggesting new songs based on your listening history.",
                    "Creating a backup copy of a folder on an external hard drive."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Imagine teaching a child to recognize a 'dog'. Instead of writing down a complex manual ('four legs, tail, wet nose, makes a bark sound'), you simply point out 100 dogs and 100 cats in real life. Over time, the child's brain automatically learns to spot the features of a dog on their own. Machine Learning does the exact same thing with data!",
        simpleQuestion: {
            text: "In machine learning, how does a computer learn to tell a dog from a cat?",
            options: [
                "A human programmer writes thousands of 'if-else' statements detailing every nose and tail shape.",
                "It reviews many labeled pictures of dogs and cats, automatically identifying the features that set them apart.",
                "It searches the internet for articles explaining the scientific classification of dogs."
            ],
            correctIndex: 1
        }
    },
    {
        id: "neural-nets",
        difficulty: "beginner",
        title: "Neural Networks (NN)",
        explanation: "A machine learning architecture inspired by the structure of neurons in the human brain. It uses layers of interconnected node groups (artificial neurons). Data enters the input layer, travels through hidden layers that apply weights to extract features, and exits the output layer as a final prediction or classification.",
        examples: [
            "Facial recognition algorithms unlocking modern smartphones.",
            "Optical character recognition (OCR) scanning paper invoices and turning them into text.",
            "Handwritten digit classification used by postal services to sort letters by zip code."
        ],
        questions: [
            {
                text: "What biological system inspired the creation of artificial Neural Networks?",
                options: [
                    "The vascular blood circulation system.",
                    "The neural network of the human brain.",
                    "The root structures of ancient trees.",
                    "The digestive pathway of single-cell organisms."
                ],
                correctIndex: 1
            },
            {
                text: "What is the primary role of the 'hidden layers' in a neural network?",
                options: [
                    "They store deleted files that users want to hide from search utilities.",
                    "They display advertisements while the model is compiling.",
                    "They process input signals, applying weights to extract features and complex patterns.",
                    "They physically protect the computer's CPU from overheating."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Think of a neural network like a chain of whispers. The first person looks at a blurry photo and points out lines. They tell the second person, who notices circles. The third person combines lines and circles to identify a face. Each person is a 'layer' of neurons, working together to solve a puzzle step-by-step.",
        simpleQuestion: {
            text: "How does information travel through an artificial neural network?",
            options: [
                "It remains static in a database and does not move.",
                "It passes sequentially through layers of connected nodes, with each layer processing increasingly complex details.",
                "It goes directly from the computer screen to the user's brain via light waves."
            ],
            correctIndex: 1
        }
    },
    {
        id: "comp-vision",
        difficulty: "beginner",
        title: "Computer Vision (CV)",
        explanation: "The field of AI dedicated to giving computers the ability to see and interpret visual information from the world. Computers process digital images and videos by treating them as grids of numbers (pixel values) and applying math to detect lines, shapes, objects, and activities.",
        examples: [
            "Autonomous cars identifying lanes, traffic lights, and pedestrians in real time.",
            "Augmented reality (AR) filters placing virtual items on a user's face.",
            "Medical imaging software scanning MRI scans to flag anomalies for doctors."
        ],
        questions: [
            {
                text: "How does a computer represent a digital image when processing it?",
                options: [
                    "As a collection of written words describing the scene.",
                    "As a grid of numerical values representing pixel colors and brightness.",
                    "As a physical drawing stored in the computer's optical drive.",
                    "As a sound wave that translates colors to pitches."
                ],
                correctIndex: 1
            },
            {
                text: "Which AI field is active when an autonomous car detects a red light ahead?",
                options: [
                    "Audio Processing",
                    "Database Querying",
                    "Natural Language Processing",
                    "Computer Vision"
                ],
                correctIndex: 3
            }
        ],
        simpleExplanation: "To a computer, a photo is just a giant spreadsheet of color numbers. Computer Vision is like teaching a computer to play 'I Spy'. It looks for groups of numbers that form lines, shapes, and patterns, eventually learning to say: 'Aha! Those numbers look like a red bicycle!'",
        simpleQuestion: {
            text: "What is the core goal of Computer Vision?",
            options: [
                "To speed up the download rate of large movie files.",
                "To enable computers to read, analyze, and make sense of visual data like photos and videos.",
                "To help computers create music playlists based on paintings."
            ],
            correctIndex: 1
        }
    },
    {
        id: "supervised-learning",
        difficulty: "beginner",
        title: "Supervised Learning",
        explanation: "A category of machine learning where the algorithm is trained on 'labeled data'. This means every training sample consists of an input paired with the correct output. The model learns the mapping function from inputs to outputs, allowing it to predict labels for future, unseen inputs.",
        examples: [
            "Training an email filter on messages marked explicitly as 'Spam' or 'Inbox'.",
            "Predicting student exam grades based on study hours, using historical records of past students.",
            "Categorizing images of plants as 'toxic' or 'safe' based on expert-curated botanical catalogs."
        ],
        questions: [
            {
                text: "What distinguishes Supervised Learning from other training methodologies?",
                options: [
                    "It requires constant human supervision during runtime.",
                    "It runs only when supervised by a certified cloud administrator.",
                    "It relies on training data that contains both inputs and correct output labels.",
                    "It is strictly used to monitor workers in office environments."
                ],
                correctIndex: 2
            },
            {
                text: "Which of the following is a classic example of Supervised Learning?",
                options: [
                    "An AI sorting unsorted customer reviews into clusters without any starting categories.",
                    "An algorithm learning to play Super Mario by trying random controls and getting points.",
                    "Training a model to predict housing prices using historical sales data with recorded home prices.",
                    "A computer searching a drive to locate duplicate photos."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Imagine studying for a test using flashcards. Every card has a question on the front (input) and the correct answer written on the back (label). By reviewing the cards repeatedly, you learn the connections. That is Supervised Learning: learning with an answer key!",
        simpleQuestion: {
            text: "What is 'labeled data' in supervised learning?",
            options: [
                "Data that has been marked as classified or top-secret.",
                "Files that are sorted alphabetically inside database folders.",
                "Information that includes the correct answers or results alongside the inputs."
            ],
            correctIndex: 2
        }
    },
    {
        id: "nlp-intro",
        difficulty: "beginner",
        title: "Natural Language Processing (NLP)",
        explanation: "The branch of AI concerned with giving computers the ability to understand, interpret, and manipulate human language. NLP combines computational linguistics with machine learning to process text or voice data, resolving ambiguities in human expression.",
        examples: [
            "Smart assistants (like Siri or Alexa) recognizing voice commands and speaking back.",
            "Language translation applications converting English web pages to Spanish in seconds.",
            "Sentiment analysis software scanning reviews to see if customers are happy or angry."
        ],
        questions: [
            {
                text: "What is the primary objective of Natural Language Processing?",
                options: [
                    "Teaching computers to translate code from C++ to Python.",
                    "Enabling computers to read, hear, interpret, and understand human languages.",
                    "Optimizing database search speeds using binary indexing.",
                    "Creating realistic artificial speaking voices for robots."
                ],
                correctIndex: 1
            },
            {
                text: "Which tool is using NLP when analyzing online reviews for customer satisfaction?",
                options: [
                    "An image editing app.",
                    "A spreadsheet formulas builder.",
                    "A sentiment analysis application.",
                    "A malware firewall scanner."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Human speech is messy—we use sarcasm, slang, and context. NLP is like giving the computer a dictionary and a grammar guide, combined with a smart brain, so it can read between the lines, translate languages, and understand what we mean, not just what we type.",
        simpleQuestion: {
            text: "Which of the following is an everyday use of Natural Language Processing?",
            options: [
                "Scanning a QR code to pay a bill.",
                "Typing an email and having translation software convert it into another language.",
                "Compressing a large video file into a ZIP archive."
            ],
            correctIndex: 1
        }
    },

    // --- INTERMEDIATE CONCEPTS ---
    {
        id: "llms-basics",
        difficulty: "intermediate",
        title: "Large Language Models (LLMs)",
        explanation: "Advanced deep learning systems trained on astronomical quantities of textual data (books, articles, websites). At their core, LLMs use statistical probabilities to predict the most likely next word in a sequence. By scaling parameters and data, they develop a general ability to write code, compose text, and answer complex questions.",
        examples: [
            "Chatbots providing customer support by understanding and replying to requests.",
            "Copilot assistants writing computer programs from plain-text descriptions.",
            "Summarization engines condensing 50-page financial audits into executive bullet points."
        ],
        questions: [
            {
                text: "How does a Large Language Model generate coherent text responses?",
                options: [
                    "It searches the internet in real time and copies and pastes relevant paragraphs.",
                    "It retrieves pre-written scripts written by support teams.",
                    "It calculates the statistical probability of the next word based on all preceding words in the prompt.",
                    "It uses a random word generator and arranges words alphabetically."
                ],
                correctIndex: 2
            },
            {
                text: "What does the 'Large' in Large Language Models primarily denote?",
                options: [
                    "The physical dimensions of the servers hosting the model files.",
                    "The massive volume of training text and the quantity of internal neural parameters.",
                    "The large font size utilized in the model's user interface.",
                    "The high electricity cost associated with running the database."
                ],
                correctIndex: 1
            }
        ],
        simpleExplanation: "Think of an LLM as a super-advanced version of your phone's autocomplete. Because it has read almost every public page on the internet, it is incredibly good at guessing the next word. When you ask it a question, it just guesses the words that would make the most sensible answer!",
        simpleQuestion: {
            text: "How do LLMs write logical paragraphs?",
            options: [
                "By matching keywords to pre-made templates written by copywriters.",
                "By predicting the next most logical word over and over based on their training.",
                "By translating your text to code and running it in a terminal."
            ],
            correctIndex: 1
        }
    },
    {
        id: "reinforce-learning",
        difficulty: "intermediate",
        title: "Reinforcement Learning (RL)",
        explanation: "A machine learning paradigm where an 'agent' learns to make decisions by executing actions within an environment to maximize cumulative rewards. Through trial and error, the agent receives feedback in the form of rewards (+1) or penalties (-1), building a policy that dictates the best actions in any state.",
        examples: [
            "AI agents learning to play and defeat grandmasters in games like Chess and Go (AlphaGo).",
            "Robotic arms learning optimal grasping paths by trial and error in simulations.",
            "Dynamic pricing engines adjusting hotel room rates to maximize revenue based on customer clicks."
        ],
        questions: [
            {
                text: "What is the primary feedback mechanism used to train a Reinforcement Learning agent?",
                options: [
                    "Pre-sorted labels classifying every action as right or wrong.",
                    "Numerical signals representing rewards and penalties based on action outcomes.",
                    "Direct feedback from a human manager overseeing the code.",
                    "XML database trees updating files at regular intervals."
                ],
                correctIndex: 1
            },
            {
                text: "How does an RL agent discover the best actions to take in an unfamiliar environment?",
                options: [
                    "It follows a static flowchart written by the developer.",
                    "It loops through all database entries in alphabetical order.",
                    "It operates through trial and error, exploring different actions and learning from the rewards.",
                    "It stops execution and waits for human input."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Imagine training a puppy. When it sits on command, you give it a treat (positive reward). When it chews on your slippers, you say 'No' (penalty). The puppy doesn't know human language, but through trials, it behaves in ways that get the most treats. RL is puppy training for computer algorithms!",
        simpleQuestion: {
            text: "In Reinforcement Learning, how does the agent know if an action was successful?",
            options: [
                "It references a database of labeled pictures.",
                "It receives a positive reward value from the environment.",
                "A pop-up tells the user to grade the agent's move."
            ],
            correctIndex: 1
        }
    },
    {
        id: "gans-concept",
        difficulty: "intermediate",
        title: "Generative Adversarial Networks (GANs)",
        explanation: "An unsupervised learning framework where two neural networks compete: a 'Generator' and a 'Discriminator'. The Generator creates synthetic data (e.g. fake portraits), while the Discriminator evaluates them against real training samples. As they compete, both improve, allowing the generator to create highly realistic content.",
        examples: [
            "Generating highly realistic photos of human faces that do not exist in reality.",
            "Creating detailed training data for medical image models (synthetic X-rays).",
            "Upscaling low-resolution pixel art or old videos into high-definition outputs."
        ],
        questions: [
            {
                text: "What are the two competing neural networks inside a GAN system?",
                options: [
                    "The Processor and the Compiler.",
                    "The Encoder and the Decoder.",
                    "The Database and the Query.",
                    "The Generator and the Discriminator."
                ],
                correctIndex: 3
            },
            {
                text: "What is the primary objective of the Generator in a GAN?",
                options: [
                    "To generate reports showing memory usage statistics.",
                    "To create fake data that is realistic enough to deceive the Discriminator.",
                    "To audit security logs and detect firewall breaches.",
                    "To compress large image files into smaller formats."
                ],
                correctIndex: 1
            }
        ],
        simpleExplanation: "Imagine an art counterfeiter trying to paint a fake Picasso, and an art detective trying to spot it. At first, the counterfeiter is bad, and the detective catches them easily. But as the detective explains why it's fake, the counterfeiter learns. Eventually, the counterfeit paintings look identical to the real deal!",
        simpleQuestion: {
            text: "What happens during GAN training as the networks compete?",
            options: [
                "The detective (Discriminator) gets worse because it gets confused by the fakes.",
                "The counterfeiter (Generator) learns to make highly realistic data to try and trick the detective.",
                "Both networks crash and the computer runs out of memory."
            ],
            correctIndex: 1
        }
    },
    {
        id: "overfitting-concept",
        difficulty: "intermediate",
        title: "Overfitting",
        explanation: "A common machine learning error where a model learns the training data too well—memorizing noise, outliers, and specific details rather than general patterns. As a result, the overfitted model shows near-perfect accuracy on its training sets, but performs poorly on new, unseen test data.",
        examples: [
            "A model predicting house prices fits training data perfectly but fails to predict prices of new houses.",
            "A translation tool memorizes specific slang from a training corpus but fails to translate standard text.",
            "A chess AI defeats a specific opponent model but loses instantly to standard random players."
        ],
        questions: [
            {
                text: "Which of the following describes the key symptom of Overfitting?",
                options: [
                    "High performance on training data but poor performance on new, unseen validation data.",
                    "The model files take up too much space on the local drive.",
                    "Low training speed due to outdated computer hardware.",
                    "The model only processes text data and ignores numerical datasets."
                ],
                correctIndex: 0
            },
            {
                text: "What is a model likely doing when it is overfitted?",
                options: [
                    "Ignoring the training data completely.",
                    "Memorizing specific noise and training details rather than learning general concepts.",
                    "Running faster than ordinary models.",
                    "Self-correcting its logic without any human input."
                ],
                correctIndex: 1
            }
        ],
        simpleExplanation: "Imagine a student who prepares for a math test by memorizing the exact answers to the 20 practice questions. When they sit for the real test, the questions have different numbers. The student fails because they memorized the answers instead of learning how to do the math. That's Overfitting!",
        simpleQuestion: {
            text: "How does an overfitted model behave on a test dataset it has never seen?",
            options: [
                "It makes accurate predictions because it is highly trained.",
                "It struggles and makes mistakes because it memorized training details instead of learning the general logic.",
                "It automatically starts retraining itself."
            ],
            correctIndex: 1
        }
    },
    {
        id: "dim-reduction",
        difficulty: "intermediate",
        title: "Dimensionality Reduction",
        explanation: "The process of reducing the number of input variables (features) in a dataset. High-dimensional data (e.g. tables with 500 columns) makes models slow and prone to overfitting. Dimensionality reduction simplifies this data by projecting it into a lower-dimensional space while retaining the most critical information.",
        examples: [
            "Compressing high-resolution 3D point cloud models into 2D map projections.",
            "Principal Component Analysis (PCA) merging 50 health metrics into 3 critical index scores.",
            "Reducing image files to key facial feature points for fast identification databases."
        ],
        questions: [
            {
                text: "What is a primary benefit of using Dimensionality Reduction?",
                options: [
                    "It increases the screen resolution of output images.",
                    "It simplifies datasets, making models faster to train and reducing the risk of overfitting.",
                    "It guarantees that models will never experience server crashes.",
                    "It converts text files into executable code formats."
                ],
                correctIndex: 1
            },
            {
                text: "Which technique is commonly used to perform Dimensionality Reduction?",
                options: [
                    "Recursive File Copying (RFC)",
                    "SQL Join Queries",
                    "Principal Component Analysis (PCA)",
                    "Random Variable Initialization"
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Imagine trying to describe a house. Instead of telling a buyer the length of every window, the paint brand, the size of every door, and the color of every electrical outlet (500 variables), you summarize it: '3 bedrooms, 2 bathrooms, 2000 sq ft'. You reduced the complexity while keeping the information that matters most!",
        simpleQuestion: {
            text: "What does Dimensionality Reduction do to complex tables?",
            options: [
                "It deletes columns at random to save disk space.",
                "It compresses many features into fewer, key variables that capture the important patterns.",
                "It adds new columns of data calculated by AI."
            ],
            correctIndex: 1
        }
    },

    // --- ADVANCED CONCEPTS ---
    {
        id: "transformers-arch",
        difficulty: "advanced",
        title: "Transformer Architecture",
        explanation: "A deep learning model architecture introduced in 2017 that revolutionized sequence-to-sequence processing. Unlike older Recurrent Neural Networks (RNNs) that process text sequentially, Transformers analyze entire sequences in parallel. They leverage 'Self-Attention' to calculate mathematical connections between every word in a text, regardless of distance.",
        examples: [
            "The foundational architecture behind OpenAI's GPT models and Google's Gemini.",
            "State-of-the-art machine translation systems analyzing entire paragraphs for context.",
            "DNA sequence analysis models mapping distant genome relationships."
        ],
        questions: [
            {
                text: "What core mechanism allows Transformers to evaluate relationships between words in a sentence?",
                options: [
                    "Recursive Backpropagation",
                    "Random Forest Selection",
                    "Self-Attention",
                    "Linear Regression Gradient"
                ],
                correctIndex: 2
            },
            {
                text: "Why are Transformers faster to train than older recurrent architectures like LSTMs?",
                options: [
                    "They do not use math operations during training.",
                    "They process entire sequences in parallel instead of reading them step-by-step.",
                    "They run entirely on computer graphics cards without using system memory.",
                    "They skip the evaluation phase during model optimization."
                ],
                correctIndex: 1
            }
        ],
        simpleExplanation: "Older AI models read sentences word-by-word, like reading through a straw. Transformers look at the entire page at once. They use 'Self-Attention' to instantly link pronouns (like 'it') to their matching nouns (like 'car') five sentences back, processing everything in parallel.",
        simpleQuestion: {
            text: "What is the key advantage of the Self-Attention mechanism in Transformers?",
            options: [
                "It allows the model to look at how every word in a sequence relates to all other words at the same time.",
                "It automatically translates text files into audio formats.",
                "It limits the model to only reading one word at a time to avoid confusion."
            ],
            correctIndex: 0
        }
    },
    {
        id: "diffusion-models",
        difficulty: "advanced",
        title: "Diffusion Models",
        explanation: "A class of generative models that generate high-quality data (typically images) by reversing a gradual noise-addition process. During training, noise is slowly added to an image until it is pure static. The model learns to predict and remove this noise step-by-step, allowing it to generate new images starting from random noise.",
        examples: [
            "Image generators like Midjourney, Stable Diffusion, and DALL-E.",
            "AI speech enhancement systems filtering out heavy background noise from audio.",
            "Generative chemistry models designing molecular drug structures from scratch."
        ],
        questions: [
            {
                text: "What is the core generation process of a Diffusion Model?",
                options: [
                    "Slicing and stitching together existing stock images.",
                    "Taking random static noise and step-by-step removing noise to reveal a clear image.",
                    "Rendering a 3D wireframe mesh using computer graphics pipelines.",
                    "Applying simple blur filters to high-resolution photographs."
                ],
                correctIndex: 1
            },
            {
                text: "How are Diffusion Models trained to generate details?",
                options: [
                    "They learn to reverse the mathematical process of adding noise to images.",
                    "They are trained by scoring images created by human painters.",
                    "They copy pixels from a search engine database.",
                    "They run random pixel swaps until a picture is formed."
                ],
                correctIndex: 0
            }
        ],
        simpleExplanation: "Imagine taking a photo of a cat and slowly sprinkling sand on it until it is completely buried (adding noise). To make a new cat picture, the AI starts with a pile of sand (noise) and carefully sweeps it away grain-by-grain (removing noise) until a new cat image emerges. It knows how to undo the burying process!",
        simpleQuestion: {
            text: "What starting point does a Diffusion Model use to create an image?",
            options: [
                "A blank white digital canvas.",
                "A grid of random, static noise (like television static).",
                "A template photo selected from Google Images."
            ],
            correctIndex: 1
        }
    },
    {
        id: "clip-openai",
        difficulty: "advanced",
        title: "Contrastive Language-Image Pre-training (CLIP)",
        explanation: "An AI architecture that bridges computer vision and natural language processing. Trained on millions of image-text pairs, CLIP maps images and text captions into a shared 'embedding space'. This mathematical space allows the model to measure how closely a text string aligns with a visual image, enabling zero-shot classification.",
        examples: [
            "Image search engines retrieving photos based on complex queries ('a wet dog running on grass').",
            "Filtering out unsafe or violent images by matching them against text violation logs.",
            "Guiding image generation systems (like Stable Diffusion) to match user prompts."
        ],
        questions: [
            {
                text: "How does CLIP evaluate the connection between text and images?",
                options: [
                    "It translates the image pixels into computer code files.",
                    "It maps both text and images into a shared mathematical space to calculate their similarity.",
                    "It writes a text caption for the image and prints it out.",
                    "It counts the number of letters in the text and compares it to image colors."
                ],
                correctIndex: 1
            },
            {
                text: "Which task is CLIP exceptionally well suited for?",
                options: [
                    "Calculating physics trajectories for aerospace simulations.",
                    "Measuring how accurately a text description matches the contents of a given image.",
                    "Compiling database schemas into relational SQL code.",
                    "Generating audio tracks that match visual frequencies."
                ],
                correctIndex: 1
            }
        ],
        simpleExplanation: "Imagine a bilingual dictionary, but instead of English to Spanish, it links text to images. CLIP puts the phrase 'sleepy kitten' and a photo of a sleeping tabby cat into the exact same folder in its brain. It teaches the computer that text and pictures can mean the exact same thing.",
        simpleQuestion: {
            text: "What does CLIP compare to see if they represent the same concept?",
            options: [
                "Computer code files and compiler output.",
                "Audio recordings and written text transcripts.",
                "Natural language descriptions and visual digital images."
            ],
            correctIndex: 2
        }
    },
    {
        id: "zero-shot",
        difficulty: "advanced",
        title: "Zero-Shot Learning",
        explanation: "A machine learning scenario where a model is asked to classify or recognize concepts it did not see during training. The model relies on auxiliary descriptions or relationships (e.g. textual attributes) to bridge the gap, allowing it to correctly label novel categories based on generalized knowledge.",
        examples: [
            "An image classifier identifying a 'zebra' because it knows horses and stripes, despite never seeing a zebra picture in training.",
            "A translation model converting between two languages it has never translated directly, using a shared conceptual model.",
            "An API identifying medical conditions from symptoms it was never trained on, by reading medical encyclopedias."
        ],
        questions: [
            {
                text: "What makes Zero-Shot Learning unique compared to standard classification?",
                options: [
                    "It requires zero computer memory to execute tasks.",
                    "The model can classify concepts it was never shown during its training phase.",
                    "The training phase takes zero seconds to complete.",
                    "It does not use inputs or outputs."
                ],
                correctIndex: 1
            },
            {
                text: "How does a Zero-Shot model recognize a category it has never seen?",
                options: [
                    "It guesses at random and improves by luck.",
                    "It queries an external search engine in the background.",
                    "It uses descriptive attributes or semantic text links to connect the new concept to things it already knows.",
                    "It asks the user to label the image before returning a result."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Imagine telling someone: 'A zebra looks like a horse, but it is covered in black and white stripes.' If they have seen horses and stripes before, they will recognize a zebra the first time they see one, even if they've never seen a picture of one. That is Zero-Shot Learning!",
        simpleQuestion: {
            text: "How does a zero-shot model identify a new animal like a tapir?",
            options: [
                "By matching descriptions of its parts (like snout, ears, build) to features it has seen on other animals.",
                "By picking a random label from its database.",
                "It cannot identify it; zero-shot models always return errors for new items."
            ],
            correctIndex: 0
        }
    },
    {
        id: "rag-concept",
        difficulty: "advanced",
        title: "Retrieval-Augmented Generation (RAG)",
        explanation: "A framework that enhances LLM responses by retrieving relevant information from an external, authoritative knowledge base before generating a reply. RAG addresses the limitations of static models (like outdated data or hallucinations) by performing a vector search, inserting the retrieved content into the prompt, and requesting the LLM to write a grounded answer.",
        examples: [
            "An enterprise customer support bot searching internal company manuals to resolve specific user queries.",
            "A legal assistant AI searching recent court documents to answer legal questions accurately.",
            "A news summarizing assistant pulling the latest wire reports before writing a daily summary."
        ],
        questions: [
            {
                text: "What problem does Retrieval-Augmented Generation primarily solve for LLMs?",
                options: [
                    "The high latency of computer graphics processors.",
                    "Model hallucinations and outdated knowledge by grounding responses in retrieved, up-to-date documents.",
                    "The large file size of open-source language models.",
                    "The limitation of only generating text in English."
                ],
                correctIndex: 1
            },
            {
                text: "What are the two core phases of a RAG pipeline?",
                options: [
                    "Compiling code and executing files.",
                    "Adding noise and removing noise.",
                    "Retrieving relevant information from a database, then generating a response using that information.",
                    "Encrypting data and decrypting logs."
                ],
                correctIndex: 2
            }
        ],
        simpleExplanation: "Think of a student writing an exam. A standard LLM takes the test closed-book, relying only on what they remember. A RAG system takes the exam open-book: it first runs to the library, finds the exact pages about the exam questions, and then writes the answers based on those pages.",
        simpleQuestion: {
            text: "Why is RAG like an open-book exam?",
            options: [
                "It forces the user to write answers by hand.",
                "It allows the model to search external files for the correct facts before writing its response.",
                "It doesn't require any training data."
            ],
            correctIndex: 1
        }
    }
];

// 2. State Variables
let currentConcept = null;
let conceptHistory = {
    beginner: [],
    intermediate: [],
    advanced: []
};
let selectedAnswers = [null, null];
let selectedRetryAnswer = null;
let confettiActive = false;

// Confetti Particle System Configuration
const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animationFrameId = null;

const colors = [
    '#7f00ff', // Violet
    '#00f2fe', // Cyan
    '#ff007f', // Pink
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#f43f5e'  // Rose
];

// 3. Setup Canvas Size
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Confetti Particle Class
class ConfettiParticle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * -canvas.height - 20;
        this.size = Math.random() * 8 + 6;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.speedX = Math.random() * 4 - 2;
        this.speedY = Math.random() * 5 + 4;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 4 - 2;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.rotation += this.rotationSpeed;
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        
        // Random shape: rect or circle
        if (this.size % 2 === 0) {
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        } else {
            ctx.beginPath();
            ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.restore();
    }
}

// Start Confetti Celebration
function triggerConfetti() {
    cancelAnimationFrame(animationFrameId);
    particles = [];
    confettiActive = true;
    
    // Spawn particles
    for (let i = 0; i < 150; i++) {
        particles.push(new ConfettiParticle());
    }
    
    animateConfetti();
}

function animateConfetti() {
    if (!confettiActive) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let activeParticles = false;
    
    particles.forEach(p => {
        p.update();
        p.draw();
        if (p.y < canvas.height + 20) {
            activeParticles = true;
        }
    });
    
    if (activeParticles) {
        animationFrameId = requestAnimationFrame(animateConfetti);
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiActive = false;
    }
}

// 4. UI Engine Logic
const generateBtn = document.getElementById('generate-btn');
const scannerLoader = document.getElementById('scanner-loader');
const conceptDisplay = document.getElementById('concept-display');
const simpleExplanationPanel = document.getElementById('simple-explanation-panel');
const successPanel = document.getElementById('success-panel');

const difficultyBadge = document.getElementById('difficulty-badge');
const conceptTitle = document.getElementById('concept-title');
const conceptExplanation = document.getElementById('concept-explanation');
const conceptExamples = document.getElementById('concept-examples');
const quizQuestions = document.getElementById('quiz-questions');
const verifyQuizBtn = document.getElementById('verify-quiz-btn');

const simpleExplanationText = document.getElementById('simple-explanation-text');
const retryQuestionBox = document.getElementById('retry-question-box');
const verifyRetryBtn = document.getElementById('verify-retry-btn');
const nextConceptBtn = document.getElementById('next-concept-btn');

// Get Selected Difficulty from radio inputs
function getSelectedDifficulty() {
    const radios = document.getElementsByName('difficulty');
    for (const radio of radios) {
        if (radio.checked) {
            return radio.value;
        }
    }
    return 'beginner';
}

// Generate a random concept of selected difficulty, avoiding repeats
function generateConcept() {
    const diff = getSelectedDifficulty();
    const filtered = aiConcepts.filter(c => c.difficulty === diff);
    
    // Check if we exhausted all concepts of this difficulty
    if (conceptHistory[diff].length >= filtered.length) {
        conceptHistory[diff] = []; // Reset history
    }
    
    // Find options that are not in history
    const pool = filtered.filter(c => !conceptHistory[diff].includes(c.id));
    const selection = pool[Math.floor(Math.random() * pool.length)];
    
    // Record in history
    conceptHistory[diff].push(selection.id);
    return selection;
}

// Render the standard quiz
function renderQuiz(concept) {
    quizQuestions.innerHTML = '';
    selectedAnswers = [null, null];
    verifyQuizBtn.disabled = false;
    verifyQuizBtn.classList.remove('hidden');

    concept.questions.forEach((q, qIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-item';
        
        const qTitle = document.createElement('h4');
        qTitle.className = 'question-text';
        qTitle.textContent = `${qIndex + 1}. ${q.text}`;
        questionDiv.appendChild(qTitle);
        
        const optionsGrid = document.createElement('div');
        optionsGrid.className = 'options-grid';
        
        q.options.forEach((opt, oIndex) => {
            const letter = String.fromCharCode(65 + oIndex); // A, B, C, D
            const optionCard = document.createElement('div');
            optionCard.className = 'option-card';
            optionCard.dataset.questionIndex = qIndex;
            optionCard.dataset.optionIndex = oIndex;
            
            optionCard.innerHTML = `
                <div class="option-badge">${letter}</div>
                <div class="option-text">${opt}</div>
            `;
            
            // Handle Selection click
            optionCard.addEventListener('click', () => {
                // Ignore click if already verified
                if (verifyQuizBtn.classList.contains('hidden')) return;
                
                // Deselect other options for this question
                const siblings = optionsGrid.querySelectorAll('.option-card');
                siblings.forEach(s => s.classList.remove('selected'));
                
                optionCard.classList.add('selected');
                selectedAnswers[qIndex] = oIndex;
            });
            
            optionsGrid.appendChild(optionCard);
        });
        
        questionDiv.appendChild(optionsGrid);
        quizQuestions.appendChild(questionDiv);
    });
}

// Render the simpler retry quiz
function renderRetryQuiz(concept) {
    retryQuestionBox.innerHTML = '';
    selectedRetryAnswer = null;
    verifyRetryBtn.disabled = false;
    verifyRetryBtn.classList.remove('hidden');

    const q = concept.simpleQuestion;
    
    const qTitle = document.createElement('h4');
    qTitle.className = 'question-text';
    qTitle.textContent = q.text;
    retryQuestionBox.appendChild(qTitle);
    
    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'options-grid';
    
    q.options.forEach((opt, oIndex) => {
        const letter = String.fromCharCode(65 + oIndex);
        const optionCard = document.createElement('div');
        optionCard.className = 'option-card';
        optionCard.dataset.optionIndex = oIndex;
        
        optionCard.innerHTML = `
            <div class="option-badge">${letter}</div>
            <div class="option-text">${opt}</div>
        `;
        
        optionCard.addEventListener('click', () => {
            if (verifyRetryBtn.classList.contains('hidden')) return;
            
            const siblings = optionsGrid.querySelectorAll('.option-card');
            siblings.forEach(s => s.classList.remove('selected'));
            
            optionCard.classList.add('selected');
            selectedRetryAnswer = oIndex;
        });
        
        optionsGrid.appendChild(optionCard);
    });
    
    retryQuestionBox.appendChild(optionsGrid);
}

// Main Generation Flow Trigger
function handleConceptGeneration() {
    // 1. Reset visual panels
    conceptDisplay.classList.add('hidden');
    simpleExplanationPanel.classList.add('hidden');
    successPanel.classList.add('hidden');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettiActive = false;
    
    // 2. Show loading scanner
    scannerLoader.classList.remove('hidden');
    generateBtn.disabled = true;
    generateBtn.style.opacity = '0.6';
    
    // 3. Simulate generative scan delays
    setTimeout(() => {
        currentConcept = generateConcept();
        
        // Render Concept details
        difficultyBadge.textContent = currentConcept.difficulty;
        // Reset and assign class
        difficultyBadge.className = 'badge';
        difficultyBadge.classList.add(currentConcept.difficulty);
        
        conceptTitle.textContent = currentConcept.title;
        conceptExplanation.textContent = currentConcept.explanation;
        
        // Render examples list
        conceptExamples.innerHTML = '';
        currentConcept.examples.forEach(ex => {
            const li = document.createElement('li');
            li.textContent = ex;
            conceptExamples.appendChild(li);
        });
        
        // Render Standard Quiz
        renderQuiz(currentConcept);
        
        // Hide loader and show Display
        scannerLoader.classList.add('hidden');
        conceptDisplay.classList.remove('hidden');
        
        generateBtn.disabled = false;
        generateBtn.style.opacity = '1';
        
        // Scroll smoothly to concept presentation
        conceptDisplay.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 1200);
}

// Standard Quiz Verification Logic
function handleVerifyQuiz() {
    // 1. Check if all questions are answered
    if (selectedAnswers.includes(null)) {
        alert("Please select answers for both questions before verifying!");
        return;
    }
    
    let allCorrect = true;
    const questions = currentConcept.questions;
    
    // Loop through questions and evaluate UI responses
    questions.forEach((q, qIndex) => {
        const selected = selectedAnswers[qIndex];
        const correct = q.correctIndex;
        
        const optionsGrid = quizQuestions.children[qIndex].querySelector('.options-grid');
        const cards = optionsGrid.querySelectorAll('.option-card');
        
        cards.forEach((card, oIndex) => {
            const cardOptIndex = parseInt(card.dataset.optionIndex);
            
            // Remove selection border
            card.classList.remove('selected');
            
            if (cardOptIndex === correct) {
                // Highlight the correct answer in green
                card.classList.add('correct');
            } else if (cardOptIndex === selected) {
                // Highlight the user's wrong answer in red
                card.classList.add('wrong');
                allCorrect = false;
            }
        });
    });
    
    // Hide verify button to freeze choices
    verifyQuizBtn.classList.add('hidden');
    
    if (allCorrect) {
        // Trigger Success Celebration!
        setTimeout(() => {
            successPanel.classList.remove('hidden');
            triggerConfetti();
            successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
    } else {
        // Trigger Simple explanation slide-in
        setTimeout(() => {
            simpleExplanationText.textContent = currentConcept.simpleExplanation;
            renderRetryQuiz(currentConcept);
            simpleExplanationPanel.classList.remove('hidden');
            simpleExplanationPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 800);
    }
}

// Retry Quiz Verification Logic
function handleVerifyRetry() {
    if (selectedRetryAnswer === null) {
        alert("Please select an answer for the question first!");
        return;
    }
    
    const q = currentConcept.simpleQuestion;
    const selected = selectedRetryAnswer;
    const correct = q.correctIndex;
    
    const cards = retryQuestionBox.querySelectorAll('.option-card');
    let isCorrect = false;
    
    cards.forEach((card) => {
        const cardOptIndex = parseInt(card.dataset.optionIndex);
        card.classList.remove('selected');
        
        if (cardOptIndex === correct) {
            card.classList.add('correct');
            if (cardOptIndex === selected) {
                isCorrect = true;
            }
        } else if (cardOptIndex === selected) {
            card.classList.add('wrong');
        }
    });
    
    if (isCorrect) {
        verifyRetryBtn.classList.add('hidden');
        setTimeout(() => {
            successPanel.classList.remove('hidden');
            triggerConfetti();
            successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
    } else {
        // Wrong retry answer: explain gently and allow selecting another choice
        setTimeout(() => {
            alert("Not quite! Let's think about the explanation and try another option.");
            // Reset options to let user try again
            cards.forEach(card => {
                card.classList.remove('wrong');
                card.classList.remove('correct');
            });
            selectedRetryAnswer = null;
        }, 800);
    }
}

// 5. Connect UI Listeners
generateBtn.addEventListener('click', handleConceptGeneration);
verifyQuizBtn.addEventListener('click', handleVerifyQuiz);
verifyRetryBtn.addEventListener('click', handleVerifyRetry);
nextConceptBtn.addEventListener('click', handleConceptGeneration);
