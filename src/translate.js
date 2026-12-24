export const messages = {
    en: {
        nav: {
            home: 'Home',
            process: 'How We Work',
            services: 'Services',
            work: 'Our Work',
            pricing: 'Pricing',
            team: 'Team',
            contact: 'Contact Us',
            themeLight: 'Switch to light theme',
            themeDark: 'Switch to dark theme'
        },
        hero: {
            badge: 'Taking new clients',
            welcome: 'Welcome to',
            slogan: {
                part1: 'Smart Systems.',
                part2: 'Real Results.'
            },
            desc: 'We help businesses use technology the right way. From managing systems to building apps and websites, we create simple solutions that work.',
            workBtn: 'See Our Work',
            serviceBtn: 'See Our Services',
            socialProof: {
                count: '10+ Clients',
                status: 'Trust us'
            }
        },
        howWeWork: {
            badge: 'How We Work',
            title: 'Our Simple Process',
            subtitle: 'A clear and easy process that gets you results fast.',
            steps: {
                describe: {
                    title: 'Tell Us What You Need',
                    desc: 'Share your problem or idea with us. It can be a small fix, a new feature, or a complete system.'
                },
                match: {
                    title: 'We Pick the Right Expert',
                    desc: 'We choose a team member who knows your type of project and has done it before.'
                },
                connect: {
                    title: 'Work Together',
                    desc: 'Talk with our team through chat, video calls, or online meetings to explain details and see progress.'
                },
                solve: {
                    title: 'Get Your Solution',
                    desc: 'Our team finishes the work, tests everything, and gives you a solution that works.'
                }
            }
        },
        clientMessages: {
            badge: 'Live Updates',
            title: {
                line1: "We don't just deliver,",
                line2: 'we raise the',
                highlight: 'Bar.'
            },
            desc: 'We aim high with every project—and with our smooth process, we deliver quality work fast.',
            btn: 'See How We Work',
            notifications: {
                deploy: {
                    title: 'Devfin Team',
                    msg: 'Launch successful! System is live. 🚀',
                    time: 'Just now'
                },
                update: {
                    title: 'System Update',
                    msg: 'Made it faster. Speed up by 40%.',
                    time: '2m ago'
                },
                analytics: {
                    title: 'Stats',
                    msg: 'Monthly users hit 10k! 🎉',
                    time: '5m ago'
                },
                user: {
                    title: 'New Customer',
                    msg: 'User #8492 signed up for Pro Plan.',
                    time: '10m ago'
                }
            }
        },
        services: {
            badge: 'Services',
            title: 'What We Do',
            subtitle: 'Simple technology services that help your business grow.',
            learnMore: 'Learn more',
            includedTitle: 'What you get',
            seePricing: 'See pricing',
            close: 'Close',
            items: {
                web: {
                    title: 'Website Building',
                    desc: 'We build clean, fast websites that work well on all devices and are easy to update.',
                    features: [
                        'Design that fits your brand',
                        'Works on phone, tablet and computer',
                        'Fast loading',
                        'Easy to find on Google (SEO)',
                        'Update content yourself',
                        'Domain, hosting and SSL setup'
                    ]
                },
                mobile: {
                    title: 'Mobile Apps',
                    desc: 'We create apps for iPhone and Android that are easy to use and built for real people.',
                    features: [
                        'Apps for iPhone and Android',
                        'Simple, easy-to-use design',
                        'Push notifications',
                        'Connects to your system',
                        'Published on App Store and Google Play',
                        'Updates and fixes after launch'
                    ]
                },
                db: {
                    title: 'Data Management',
                    desc: "We organize and protect your data so it's safe, organized, and easy to find.",
                    features: [
                        'Database design',
                        'Move data from Excel or old systems',
                        'Automatic daily backups',
                        'Control who can see what',
                        'Reports and dashboards',
                        'Fast data search'
                    ]
                }
            }
        },
        techStack: {
            badge: 'Technology',
            title: 'Tools We Use',
            subtitle: 'We use the best modern tools to build strong, fast, and reliable solutions.'
        },
        projects: {
            badge: 'Our Work',
            title: 'Featured Projects',
            subtitle: "See examples of technical solutions we've built.",
            technologies: 'Built with',
            viewFeatures: 'View features',
            featuresTitle: 'What the system can do',
            close: 'Close',
            items: {
                loan: {
                    title: 'Loan Management System',
                    status: 'Live',
                    desc: 'A complete dashboard for banks to manage borrowers, calculate interest automatically, and track payments.',
                    flow: {
                        title: 'One loan, from application to the daily report',
                        steps: [
                            { title: 'Customer applies', detail: 'Staff record the customer, their documents and the loan request.' },
                            { title: 'Check and approve', detail: 'The system shows the customer\'s credit history, then a manager approves.' },
                            { title: 'Disburse and collect', detail: 'The repayment schedule is created, and every payment gets a receipt.' },
                            { title: 'Close the day', detail: 'The books close automatically, and reports update for every branch.' },
                        ]
                    },
                    modules: [
                        {
                            title: 'Loan management',
                            summary: 'Every loan, from the first application to the last payment, in one place.',
                            items: [
                                { name: 'Customers and loan applications', detail: 'Customer profiles with photos and documents, and applications tracked until approval' },
                                { name: 'Repayment schedules', detail: 'Schedules are created automatically, and each payment is tracked against them' },
                                { name: 'Interest and penalties', detail: 'Interest is calculated for you, and late payments get penalties by your rules' },
                            ],
                            reportsTitle: 'Key loan reports',
                            reports: [
                                'Loan disbursement report',
                                'Collection report',
                                'Loan portfolio report',
                                'Daily loans due report',
                                'Disbursement and collection report',
                                'Fully repaid loans report',
                                'Detailed performance report',
                                'Income by credit officer report',
                                'Daily plan report',
                                'Other reports on request',
                            ],
                        },
                        {
                            title: 'Credit history check',
                            summary: 'Know who you are lending to before you approve.',
                            items: [
                                { name: 'Customer background check', detail: 'See a customer\'s past loans and repayments before approving a new one' },
                                { name: 'Credit history tracking', detail: 'Follow each loan\'s status over time: good, late or bad' },
                            ],
                        },
                        {
                            title: 'Savings and collections',
                            summary: 'Savings, collections and cash stay accurate every day.',
                            items: [
                                { name: 'Savings management', detail: 'Open savings accounts and record deposits and withdrawals easily' },
                                { name: 'Receipts and transactions', detail: 'Print a receipt for every payment and keep the full transaction history' },
                                { name: 'Cash management', detail: 'Count the real banknotes at each branch so no money goes missing' },
                            ],
                        },
                        {
                            title: 'Accounting and finance',
                            summary: 'Every transaction goes into the books automatically.',
                            items: [
                                { name: 'Chart of accounts', detail: 'Set up accounts for capital, liabilities, income and expenses' },
                                { name: 'Accounting transactions', detail: 'Record entries and close the books daily, so past records cannot be changed by mistake' },
                                { name: 'Financial reports', detail: 'Balance sheet, profit and loss, and cash flow by branch, ready anytime' },
                            ],
                            reportsTitle: 'Key accounting reports',
                            reports: [
                                'Balance sheet',
                                'Profit and loss (summary by branch)',
                                'Income report',
                                'Expense report',
                                'Cash flow report',
                                'Branch cash report (banknotes)',
                                'Overall financial summary',
                            ],
                        },
                        {
                            title: 'HR and payroll',
                            summary: 'Staff, attendance and salaries in the same system.',
                            items: [
                                { name: 'Staff management', detail: 'Staff profiles and documents, and ID cards printed instantly' },
                                { name: 'Attendance and leave', detail: 'Clock in and out and request leave from the phone' },
                                { name: 'Payroll and KPI', detail: 'Salaries calculated twice a month, with automatic incentives for credit officers' },
                            ],
                        },
                        {
                            title: 'System and security',
                            summary: 'Grow to more branches and currencies and stay in control.',
                            items: [
                                { name: 'Branch management', detail: 'Run every branch in one system and compare them side by side' },
                                { name: 'Multi-currency support', detail: 'Lend and collect in riel and US dollars' },
                                { name: 'User permissions', detail: 'Each staff member sees and does only what their role allows' },
                            ],
                        },
                    ]
                },
                hotel: {
                    title: 'Hotel Management System',
                    status: 'Live',
                    desc: 'A complete hotel system with room booking, guest management, billing, and live room availability.',
                    features: [
                        'Room booking',
                        'Live room availability',
                        'Guest check-in and check-out',
                        'Billing and invoices',
                        'Guest history',
                        'Revenue reports'
                    ]
                },
                pos: {
                    title: 'POS Management System',
                    status: 'Enterprise',
                    desc: 'A fast Point of Sale system for retail stores. Track inventory, scan barcodes, and see live sales data.',
                    features: [
                        'Fast checkout with barcode scanning',
                        'Inventory tracking',
                        'Low-stock alerts',
                        'Printed receipts',
                        'Live sales dashboard',
                        'Staff accounts and permissions'
                    ]
                },
                school: {
                    title: 'School Management System',
                    status: 'Live',
                    desc: 'A complete system for running a school, from enrollment to report cards. Built for schools with several branches that teach Khmer and English programs side by side.',
                    flow: {
                        title: 'One school day, from roll call to the parent’s phone',
                        steps: [
                            { title: 'Teacher takes attendance', detail: 'Morning and afternoon, marked present, late, permission or absent.' },
                            { title: 'Office approves', detail: 'Staff check each subject. Once approved, teachers can no longer change it.' },
                            { title: 'Parents are notified', detail: 'One message for each session goes to the parent app.' },
                            { title: 'Everyone sees the result', detail: 'Dashboards and monthly reports update from the same record.' }
                        ]
                    },
                    modules: [
                        {
                            title: 'Students & families',
                            summary: 'Every student has one record, even when they change class, branch or program.',
                            items: [
                                { name: 'Student profiles', detail: 'Photo, personal details, enrollment and class history in one place' },
                                { name: 'Duplicate check', detail: 'Warns you before the same student is registered twice' },
                                { name: 'Several programs', detail: 'Enroll one student in both Khmer and English programs' },
                                { name: 'Class transfers', detail: 'Move students between classes and keep their earlier scores' },
                                { name: 'Families', detail: 'Link brothers and sisters to the same parents and guardians' },
                                { name: 'Behavior records', detail: 'Note good or bad behavior and what the school did about it' }
                            ]
                        },
                        {
                            title: 'Attendance',
                            summary: 'Teachers take roll in a few taps, and the office sees which classes are still missing.',
                            items: [
                                { name: 'Morning and afternoon', detail: 'Full-day classes take roll twice, and the system picks the session' },
                                { name: 'Four statuses', detail: 'Present, late, permission and absent' },
                                { name: 'Approval', detail: 'Staff review attendance before parents are told' },
                                { name: 'Holidays respected', detail: 'Attendance is closed for classes that have the day off' }
                            ],
                            reportsTitle: 'Attendance reports',
                            reports: [
                                'Monthly summary',
                                'Summary by subject',
                                'Daily sheet by subject'
                            ]
                        },
                        {
                            title: 'Scores & report cards',
                            summary: 'Teachers enter scores, and the system works out averages, ranks and ratings.',
                            items: [
                                { name: 'Score entry', detail: 'Homework, classwork and exams, with the rules set for each grade' },
                                { name: 'Scan a score sheet', detail: 'Take a photo of the handwritten sheet and the scores fill in for the teacher to check' },
                                { name: 'Deadlines and reminders', detail: 'Set a closing day and remind late teachers on Telegram' },
                                { name: 'Report approval', detail: 'Parents see a report only after the school approves it' },
                                { name: 'Teacher comments', detail: 'Write a recommendation for each student and read the parent’s reply' },
                                { name: 'Your own design', detail: 'Set the logo, fonts and signatures, then print or export to Excel' }
                            ],
                            reportsTitle: 'Score reports',
                            reports: [
                                'Monthly',
                                'Quarter',
                                'Semester',
                                'Yearly (English program)',
                                'Student transcript',
                                'Top 5 students',
                                'Work habits'
                            ]
                        },
                        {
                            title: 'Schedule & calendar',
                            summary: 'Timetables, holidays and meetings stay in one calendar.',
                            items: [
                                { name: 'Class timetables', detail: 'Build the week for each class, with a warning when lessons clash' },
                                { name: 'Free teachers', detail: 'Find who has no class at a given time when you need a substitute' },
                                { name: 'Study hours by branch', detail: 'Each branch sets its own start, break and finish times' },
                                { name: 'Holidays and events', detail: 'Import Cambodian public holidays, or add your own by class' },
                                { name: 'Meetings', detail: 'Invite teachers and see who will join, with replies from Telegram' }
                            ]
                        },
                        {
                            title: 'Teachers & classes',
                            summary: 'Set up the school year once, then assign teachers, rooms and subjects.',
                            items: [
                                { name: 'Teacher profiles', detail: 'Their classes and subjects, across several branches if needed' },
                                { name: 'Excel import', detail: 'Add many teachers at once, with login accounts created for them' },
                                { name: 'QR login', detail: 'Teachers scan a one-time code to sign in without typing a password' },
                                { name: 'Classes and rooms', detail: 'Set the grade, room, shift and class teacher for every class' },
                                { name: 'Subjects and grading', detail: 'Set maximum scores and ratings, then copy them to other grades' }
                            ]
                        },
                        {
                            title: 'Parent app',
                            summary: 'Parents follow their children from the phone instead of calling the school.',
                            items: [
                                { name: 'Attendance alerts', detail: 'Know whether the child arrived, for each session' },
                                { name: 'Attendance history', detail: 'Look back at past days and months' },
                                { name: 'Timetable', detail: 'See what the child studies each day' },
                                { name: 'Leave requests', detail: 'Ask for permission from the app, and the school answers on Telegram' },
                                { name: 'Report cards', detail: 'Open approved results by month, quarter or semester' },
                                { name: 'Parent comments', detail: 'Reply to the teacher directly on the report' }
                            ]
                        },
                        {
                            title: 'Administration',
                            summary: 'The school decides who can see and change each part of the system.',
                            items: [
                                { name: 'Several branches', detail: 'Manage every branch from one system' },
                                { name: 'Roles and permissions', detail: 'Choose exactly what each role can view, add, edit or approve' },
                                { name: 'Activity log', detail: 'See who changed what, and when' },
                                { name: 'Login activity', detail: 'Check which staff, teachers and parents use the system' },
                                { name: 'Problems and requests', detail: 'Users report a problem or ask for a feature inside the system' },
                                { name: 'Khmer and English', detail: 'Switch language at any time, on a computer or phone' }
                            ]
                        }
                    ]
                }
            }
        },
        // Sample text inside the project pictures (ProjectScreen.vue)
        signs: { loan: 'LOANS', hotel: 'HOTEL', pos: 'SHOP', school: 'SCHOOL' },
        screens: {
            loan: {
                stats: ['Total lent', 'Collected', 'Late'],
                chart: 'Monthly lending',
                names: ['Sok Dara', 'Chan Sophea', 'Heng Vichet', 'Mao Sreynich'],
                status: { ok: 'Good', warn: 'Late', bad: 'Bad' },
            },
            hotel: {
                legend: ['Occupied', 'Free', 'Cleaning'],
                guest: 'Sok Dara',
                details: ['Room', 'Nights', 'Total'],
                checkIn: 'Check in',
            },
            pos: {
                products: ['Iced coffee', 'Water', 'Rice', 'Bread', 'Milk tea', 'Snack'],
                receipt: 'Order',
                total: 'Total',
                pay: 'Pay',
            },
            school: {
                title: 'Attendance today',
                names: ['Sok Dara', 'Chan Sophea', 'Heng Vichet', 'Mao Sreynich', 'Kim Rithy'],
                className: 'Grade 9A',
                rate: 'Present',
                week: 'This week',
            },
        },
        pricing: {
            badge: 'Pricing',
            title: 'Clear, Simple Pricing',
            subtitle: 'Choose the right plan for your business. No hidden costs.',
            getStarted: 'Get Started',
            plans: {
                standard: {
                    name: 'Website',
                    price: '$200',
                    period: 'starting from',
                    desc: 'A clean, professional website to get your business online.',
                    features: [
                        'Works on phone and computer',
                        'Easy to find on Google',
                        'Update text and photos yourself',
                        'Help whenever you need it'
                    ]
                },
                sme: {
                    name: 'Website + System',
                    price: '$800',
                    period: 'starting from',
                    desc: 'A website plus a system to run your business: sales, stock or customers.',
                    features: [
                        'Website + management system',
                        'Admin dashboard for your team',
                        'Connect to payments and apps you use',
                        'Fast and smooth to use',
                        'Priority support'
                    ]
                },
                enterprise: {
                    name: 'Custom System',
                    price: 'Custom',
                    period: 'contact us',
                    desc: 'A system built around how your company works, with a team that looks after it.',
                    features: [
                        'Built fully to your needs',
                        'Handles many users at once',
                        'Strong security',
                        'Your own project manager',
                        'Daily data backup',
                        'Your own private server',
                        '24/7 support'
                    ]
                }
            }
        },
        clients: {
            badge: 'REVIEWS',
            title: 'What Clients Say',
            reviews: {
                r1: {
                    company: 'Angkor Innovations',
                    author: 'Sokha Chan',
                    role: 'CEO & Founder',
                    text: "Devfin upgraded our entire inventory system. The switch was smooth, and their support team really gets what we need."
                },
                r2: {
                    company: 'Khmer Coffee House',
                    author: 'Bopha Dara',
                    role: 'Operations Manager',
                    text: "The cash register system they built for our 5 stores is super stable. It handles our busy morning rush without slowing down. Highly recommend!"
                },
                r3: {
                    company: 'Phnom Penh Estates',
                    author: 'Veasna Ly',
                    role: 'Real Estate Agent',
                    text: "Our new property website is fast and works great on phones. Clients love how easy it is to book viewings right from the app."
                },
                r4: {
                    company: 'Mekong Logistics',
                    author: 'Rithy Sam',
                    role: 'IT Director',
                    text: "We needed a custom tracking system for our trucks. Devfin built a solid dashboard that shows us everything in real-time."
                },
                r5: {
                    company: 'Srey Nich Fashion',
                    author: 'Srey Nich',
                    role: 'Online Seller',
                    text: "I moved from selling on Facebook to my own online store built by Devfin. Sales doubled because checkout is so easy."
                },
                r6: {
                    company: 'Smart Edu Cambodia',
                    author: 'Piseth Chea',
                    role: 'School Director',
                    text: "The student system helps us track attendance and grades easily. It saves our admin staff hours every week."
                },
                r7: {
                    company: 'Siem Reap Travels',
                    author: 'Leakhena Nget',
                    role: 'Tour Operator',
                    text: "Their booking system works perfectly with local payment options like ABA. It's exactly what we needed for international tourists."
                },
                r8: {
                    company: 'Kroma Digital',
                    author: 'Dara Vong',
                    role: 'Marketing Lead',
                    text: "Professional, on time, and skilled. They helped us build a marketing automation tool that competes with international software."
                }
            }
        },
        team: {
            badge: 'Our Team',
            title: 'Meet The Team',
            subtitle: 'Experts focused on quality and new ideas.',
            members: {
                lykoura: {
                    name: 'Leng Lykoura',
                    role: 'Founder, DevOps, Web Developer',
                    desc: 'Founder of Devfin. Full-stack developer (Vue, Laravel, ASP.NET) who also runs our servers and deployments.'
                },
                tela: {
                    name: 'Teang Tela',
                    role: 'Web Developer',
                    desc: 'Full-stack web developer skilled in Vue and Laravel.'
                },
                theang: {
                    name: 'Thea Chantheang',
                    role: 'Co-Founder, Web Developer',
                    desc: 'Full-stack web developer skilled in Vue and Laravel.'
                },
            }
        },
        footer: {
            desc: 'Creating technology solutions for finance and retail businesses. Building systems that grow with your vision.',
            services: 'Services',
            items: {
                web: 'Website Building',
                mobile: 'Mobile Apps',
                db: 'Data Management'
            },
            connect: 'Connect',
            company: 'Company',
            backToTop: 'Back to top',
            copyright: '© {year} Devfin. Technology Solutions. All rights reserved.'
        }
    },
    km: {
        nav: {
            home: 'ទំព័រដើម',
            process: 'របៀបធ្វើការ',
            services: 'សេវាកម្ម',
            work: 'ការងាររបស់យើង',
            pricing: 'តម្លៃសេវា',
            team: 'ក្រុមការងារ',
            contact: 'ទាក់ទងយើង',
            themeLight: 'ប្ដូរទៅផ្ទៃភ្លឺ',
            themeDark: 'ប្ដូរទៅផ្ទៃងងឹត'
        },
        hero: {
            badge: 'ទទួលអតិថិជនថ្មី',
            welcome: 'ស្វាគមន៍មកកាន់',
            slogan: {
                part1: 'ប្រព័ន្ធងាយប្រើ',
                part2: 'លទ្ធផលពិតប្រាកដ'
            },
            desc: 'យើងបង្កើតគេហទំព័រ កម្មវិធីទូរស័ព្ទ និងប្រព័ន្ធគ្រប់គ្រង សម្រាប់អាជីវកម្មរបស់អ្នក។ ប្រើងាយ មានសុវត្ថិភាព និងជួយឱ្យការងាររបស់អ្នកលឿន និងរីកចម្រើន។',
            workBtn: 'មើលការងារ',
            serviceBtn: 'មើលសេវា',
            socialProof: {
                count: 'អតិថិជន ១០+',
                status: 'ជឿទុកចិត្តយើង'
            }
        },
        howWeWork: {
            badge: 'របៀបធ្វើការ',
            title: 'យើងធ្វើការយ៉ាងណា',
            subtitle: 'ដំណើរការងាយៗ ដែលឆាប់បានលទ្ធផល',
            steps: {
                describe: {
                    title: 'ប្រាប់អ្វីដែលអ្នកត្រូវការ',
                    desc: 'ប្រាប់យើងពីបញ្ហា ឬការងារដែលអ្នកចង់ធ្វើ។ អាចជាការជួសជុល បង្កើតថ្មី ឬកែលម្អ។'
                },
                match: {
                    title: 'យើងជ្រើសអ្នកជំនាញ',
                    desc: 'យើងជ្រើសអ្នកជំនាញដែលស្គាល់ការងារនេះ និងមានបទពិសោធន៍។'
                },
                connect: {
                    title: 'ធ្វើការជាមួយគ្នា',
                    desc: 'អ្នកអាចជជែក ហៅវីដេអូ ឬប្រជុំអនឡាញជាមួយក្រុមយើងបាន។'
                },
                solve: {
                    title: 'ប្រគល់ការងារ',
                    desc: 'យើងធ្វើការងារឱ្យបានត្រឹមត្រូវ សាកល្បង និងប្រគល់តាមកាលកំណត់។'
                }
            }
        },
        clientMessages: {
            badge: 'ពត៌មានថ្មីៗ',
            title: {
                line1: "យើងមិនគ្រាន់ផ្តល់សេវា",
                line2: 'យើងបង្កើត',
                highlight: 'គុណភាពថ្មី'
            },
            desc: 'យើងធ្វើការយកចិត្តទុកដាក់ ហើយប្រគល់ការងារឱ្យបានត្រឹមត្រូវ និងលឿន។',
            btn: 'មើលរបៀបធ្វើការ',
            notifications: {
                deploy: {
                    title: 'ក្រុម Devfin',
                    msg: 'ដាក់ប្រព័ន្ធបានហើយ! 🚀',
                    time: 'ទើបនេះ'
                },
                update: {
                    title: 'ធ្វើបច្ចុប្បន្នភាព',
                    msg: 'ប្រព័ន្ធលឿនជាង ៤០%',
                    time: '២នាទីមុន'
                },
                analytics: {
                    title: 'ស្ថិតិ',
                    msg: 'មានអ្នកប្រើប្រាស់ ១០ពាន់នាក់! 🎉',
                    time: '៥នាទីមុន'
                },
                user: {
                    title: 'មានអតិថិជនថ្មី',
                    msg: 'អ្នកប្រើ #8492 ចុះឈ្មោះគម្រោង Pro',
                    time: '១០នាទីមុន'
                }
            }
        },
        services: {
            badge: 'សេវាកម្ម',
            title: 'យើងធ្វើអ្វី',
            subtitle: 'សេវាបច្ចេកវិទ្យាដែលជួយអាជីវកម្មរបស់អ្នក',
            learnMore: 'អានបន្ថែម',
            includedTitle: 'អ្វីដែលអ្នកនឹងទទួលបាន',
            seePricing: 'មើលតម្លៃ',
            close: 'បិទ',
            items: {
                web: {
                    title: 'គេហទំព័រ',
                    desc: 'បង្កើតគេហទំព័រស្អាត លឿន និងងាយប្រើលើគ្រប់ឧបករណ៍។',
                    features: [
                        'រចនាតាមស្លាកសញ្ញា (Brand) របស់អ្នក',
                        'ប្រើបានលើទូរស័ព្ទ ថេប្លេត និងកុំព្យូទ័រ',
                        'បើកលឿន',
                        'ងាយស្វែងរកលើ Google (SEO)',
                        'កែមាតិកាដោយខ្លួនឯង',
                        'រៀបចំ Domain, Hosting និង SSL'
                    ]
                },
                mobile: {
                    title: 'កម្មវិធីទូរស័ព្ទ',
                    desc: 'បង្កើតកម្មវិធីសម្រាប់ iOS និង Android ដែលលឿន និងងាយប្រើ។',
                    features: [
                        'កម្មវិធីសម្រាប់ iPhone និង Android',
                        'រចនាសាមញ្ញ ងាយប្រើ',
                        'ផ្ញើការជូនដំណឹង (Notification)',
                        'ភ្ជាប់ជាមួយប្រព័ន្ធរបស់អ្នក',
                        'ដាក់លើ App Store និង Google Play',
                        'អាប់ដេត និងជួសជុលក្រោយដាក់ឱ្យប្រើ'
                    ]
                },
                db: {
                    title: 'ប្រព័ន្ធទិន្នន័យ',
                    desc: 'រៀបចំទិន្នន័យឱ្យមានសុវត្ថិភាព មានរបៀប និងងាយប្រើ។',
                    features: [
                        'រចនាមូលដ្ឋានទិន្នន័យ',
                        'ផ្ទេរទិន្នន័យពី Excel ឬប្រព័ន្ធចាស់',
                        'បម្រុងទុកទិន្នន័យស្វ័យប្រវត្តិរាល់ថ្ងៃ',
                        'កំណត់សិទ្ធិអ្នកចូលមើលទិន្នន័យ',
                        'របាយការណ៍ និងផ្ទាំងស្ថិតិ',
                        'ស្វែងរកទិន្នន័យបានលឿន'
                    ]
                }
            }
        },
        techStack: {
            badge: 'បច្ចេកវិទ្យា',
            title: 'ឧបករណ៍ដែលយើងប្រើ',
            subtitle: 'យើងប្រើបច្ចេកវិទ្យាទំនើប ដើម្បីបង្កើតដំណោះស្រាយល្អបំផុត។'
        },
        projects: {
            badge: 'ការងាររបស់យើង',
            title: 'គម្រោងសំខាន់ៗ',
            subtitle: 'បង្ហាញជំនាញក្នុងការបង្កើតដំណោះស្រាយបច្ចេកទេស',
            technologies: 'បច្ចេកវិទ្យា',
            viewFeatures: 'មើលមុខងារ',
            featuresTitle: 'មុខងាររបស់ប្រព័ន្ធ',
            close: 'បិទ',
            items: {
                loan: {
                    title: 'ប្រព័ន្ធគ្រប់គ្រងប្រាក់កម្ចី',
                    status: 'កំពុងដំណើរការ',
                    desc: 'ប្រព័ន្ធគ្រប់គ្រងប្រាក់កម្ចីសម្រាប់ធនាគារ។ គណនាការប្រាក់ស្វ័យប្រវត្តិ និងតាមដានការសងប្រាក់។',
                    flow: {
                        title: 'កម្ចីមួយ ពីការស្នើសុំ ដល់របាយការណ៍ប្រចាំថ្ងៃ',
                        steps: [
                            { title: 'អតិថិជនស្នើសុំ', detail: 'បុគ្គលិកកត់ត្រាព័ត៌មានអតិថិជន ឯកសារ និងសំណើកម្ចី។' },
                            { title: 'ពិនិត្យ និងអនុម័ត', detail: 'ប្រព័ន្ធបង្ហាញប្រវត្តិឥណទានអតិថិជន បន្ទាប់មកអ្នកគ្រប់គ្រងអនុម័ត។' },
                            { title: 'បើកប្រាក់ និងប្រមូលប្រាក់', detail: 'តារាងសងប្រាក់បង្កើតស្វ័យប្រវត្តិ ហើយការបង់ម្តងៗមានបង្កាន់ដៃ។' },
                            { title: 'បិទបញ្ជីប្រចាំថ្ងៃ', detail: 'បិទបញ្ជីស្វ័យប្រវត្តិ ហើយរបាយការណ៍គ្រប់សាខាធ្វើបច្ចុប្បន្នភាពភ្លាមៗ។' },
                        ]
                    },
                    modules: [
                        {
                            title: 'គ្រប់គ្រងប្រាក់កម្ចី',
                            summary: 'កម្ចីនីមួយៗ ចាប់ពីសំណើដំបូង ដល់ការបង់ចុងក្រោយ នៅកន្លែងតែមួយ។',
                            items: [
                                { name: 'អតិថិជន និងសំណើកម្ចី', detail: 'ប្រវត្តិរូបអតិថិជន រូបថត និងឯកសារ ហើយតាមដានសំណើរហូតដល់អនុម័ត' },
                                { name: 'កាលវិភាគបង់ប្រាក់', detail: 'បង្កើតតារាងសងស្វ័យប្រវត្តិ និងតាមដានការបង់នីមួយៗ' },
                                { name: 'ការប្រាក់ និងពិន័យ', detail: 'គណនាការប្រាក់ស្វ័យប្រវត្តិ និងពិន័យការបង់យឺតតាមគោលការណ៍របស់អ្នក' },
                            ],
                            reportsTitle: 'របាយការណ៍កម្ចីសំខាន់ៗ',
                            reports: [
                                'របាយការណ៍ ផ្ដល់ប្រាក់កម្ចី',
                                'របាយការណ៍ ការប្រមូលប្រាក់',
                                'របាយការណ៍ ទុនឥណទាន',
                                'របាយការណ៍ កម្ចីត្រូវទទួលប្រចាំថ្ងៃ',
                                'របាយការណ៍ ទម្លាក់ទុន និងប្រមូល',
                                'របាយការណ៍ កម្ចីបានប្រមូលហើយ',
                                'របាយការណ៍ លទ្ធផលលម្អិត',
                                'របាយការណ៍ ចំណូលតាមមន្រ្តីឥណទាន',
                                'របាយការណ៍ ផែនការប្រចាំថ្ងៃ',
                                'របាយការណ៍ ផ្សេងៗតាមតម្រូវការជាក់ស្តែង',
                            ],
                        },
                        {
                            title: 'ពិនិត្យប្រវត្តិឥណទាន',
                            summary: 'ស្គាល់អតិថិជនច្បាស់ មុនពេលអនុម័តកម្ចី។',
                            items: [
                                { name: 'ពិនិត្យប្រវត្តិអតិថិជន', detail: 'មើលកម្ចី និងការសងពីមុនរបស់អតិថិជន មុនអនុម័តកម្ចីថ្មី' },
                                { name: 'តាមដានប្រវត្តិឥណទាន', detail: 'ដឹងស្ថានភាពកម្ចីនីមួយៗ (ល្អ, យឺត, ខូច)' },
                            ],
                        },
                        {
                            title: 'ប្រាក់សន្សំ និងការប្រមូលប្រាក់',
                            summary: 'ប្រាក់សន្សំ ការប្រមូល និងសាច់ប្រាក់ ត្រឹមត្រូវរាល់ថ្ងៃ។',
                            items: [
                                { name: 'គ្រប់គ្រងប្រាក់សន្សំ', detail: 'បើកគណនីសន្សំ និងកត់ត្រាការដាក់-ដកប្រាក់ងាយស្រួល' },
                                { name: 'បង្កាន់ដៃ និងប្រតិបត្តិការ', detail: 'បោះពុម្ពបង្កាន់ដៃគ្រប់ការបង់ និងរក្សាប្រវត្តិប្រតិបត្តិការទាំងអស់' },
                                { name: 'គ្រប់គ្រងសាច់ប្រាក់', detail: 'ផ្ទៀងផ្ទាត់ចំនួនសន្លឹកលុយជាក់ស្តែងនៅសាខា មិនខ្លាចបាត់' },
                            ],
                        },
                        {
                            title: 'គណនេយ្យ និងហិរញ្ញវត្ថុ',
                            summary: 'ប្រតិបត្តិការនីមួយៗចូលបញ្ជីគណនេយ្យស្វ័យប្រវត្តិ។',
                            items: [
                                { name: 'គ្រប់គ្រងគណនី', detail: 'រៀបចំគណនីដើមទុន បំណុល ចំណូល និងចំណាយ' },
                                { name: 'ប្រតិបត្តិការគណនេយ្យ', detail: 'កត់ត្រាប្រតិបត្តិការ និងបិទបញ្ជីរាល់ថ្ងៃ ការពារការកែទិន្នន័យខុស' },
                                { name: 'របាយការណ៍ហិរញ្ញវត្ថុ', detail: 'តុល្យការ ចំណេញ-ខាត និងលំហូរសាច់ប្រាក់តាមសាខា ពេលណាក៏បាន' },
                            ],
                            reportsTitle: 'របាយការណ៍គណនេយ្យសំខាន់ៗ',
                            reports: [
                                'របាយការណ៍ តុល្យការ',
                                'របាយការណ៍ ចំណេញ-ខាត (សង្ខេបតាមសាខា)',
                                'របាយការណ៍ ចំណូល',
                                'របាយការណ៍ ចំណាយ',
                                'របាយការណ៍ លំហូរសាច់ប្រាក់',
                                'របាយការណ៍ សាច់ប្រាក់ប្រចាំសាខា (សន្លឹកលុយ)',
                                'របាយការណ៍ សង្ខេបហិរញ្ញវត្ថុរួម',
                            ],
                        },
                        {
                            title: 'ធនធានមនុស្ស និងប្រាក់ខែ',
                            summary: 'បុគ្គលិក វត្តមាន និងប្រាក់ខែ នៅក្នុងប្រព័ន្ធតែមួយ។',
                            items: [
                                { name: 'គ្រប់គ្រងបុគ្គលិក', detail: 'ប្រវត្តិរូប ឯកសារ និងបោះពុម្ពកាតបុគ្គលិកភ្លាមៗ' },
                                { name: 'វត្តមាន និងការឈប់សម្រាក', detail: 'ចុះវត្តមាន (Clock in/out) និងសុំច្បាប់តាមទូរស័ព្ទ' },
                                { name: 'ប្រាក់ខែ និង KPI', detail: 'គណនាប្រាក់ខែពាក់កណ្ដាលខែម្ដង និង Incentive ជូន CO ស្វ័យប្រវត្តិ' },
                            ],
                        },
                        {
                            title: 'គ្រប់គ្រងប្រព័ន្ធ និងសុវត្ថិភាព',
                            summary: 'ពង្រីកសាខា និងរូបិយប័ណ្ណ ដោយគ្រប់គ្រងបានគ្រប់ពេល។',
                            items: [
                                { name: 'គ្រប់គ្រងសាខា', detail: 'គ្រប់គ្រងគ្រប់សាខាក្នុងប្រព័ន្ធតែមួយ និងប្រៀបធៀបគ្នា' },
                                { name: 'គាំទ្ររូបិយប័ណ្ណច្រើន', detail: 'ផ្តល់កម្ចី និងប្រមូលប្រាក់ជាប្រាក់រៀល និងដុល្លារ' },
                                { name: 'សិទ្ធិអ្នកប្រើប្រាស់', detail: 'បុគ្គលិកម្នាក់ៗ មើល និងធ្វើបានតែអ្វីដែលតួនាទីអនុញ្ញាត' },
                            ],
                        },
                    ]
                },
                hotel: {
                    title: 'ប្រព័ន្ធគ្រប់គ្រងសណ្ឋាគារ',
                    status: 'កំពុងដំណើរការ',
                    desc: 'ប្រព័ន្ធគ្រប់គ្រងសណ្ឋាគារ កក់បន្ទប់ គ្រប់គ្រងភ្ញៀវ គិតលុយ និងមើលស្ថិតិ។',
                    features: [
                        'កក់បន្ទប់',
                        'មើលបន្ទប់ទំនេរភ្លាមៗ',
                        'Check-in និង Check-out ភ្ញៀវ',
                        'គិតលុយ និងចេញវិក្កយបត្រ',
                        'ប្រវត្តិភ្ញៀវ',
                        'ស្ថិតិ និងរបាយការណ៍ចំណូល'
                    ]
                },
                pos: {
                    title: 'ប្រព័ន្ធគ្រប់គ្រង POS',
                    status: 'សហគ្រាសធំ',
                    desc: 'ម៉ាស៊ីនគិតលុយសម្រាប់ហាងលក់រាយ។ តាមដានស្តុក ស្កេនបាកូដ និងមើលស្ថិតិការលក់។',
                    features: [
                        'គិតលុយរហ័ស ស្កេនបាកូដ',
                        'តាមដានស្តុក',
                        'ជូនដំណឹងពេលស្តុកជិតអស់',
                        'បោះពុម្ពវិក្កយបត្រ',
                        'មើលស្ថិតិការលក់ភ្លាមៗ',
                        'គណនីបុគ្គលិក និងសិទ្ធិ'
                    ]
                },
                school: {
                    title: 'ប្រព័ន្ធគ្រប់គ្រងសាលារៀន',
                    status: 'កំពុងដំណើរការ',
                    desc: 'ប្រព័ន្ធគ្រប់គ្រងសាលារៀនពេញលេញ ចាប់ពីការចុះឈ្មោះ រហូតដល់ព្រឹត្តិបត្រពិន្ទុ។ សម្រាប់សាលាដែលមានច្រើនសាខា និងបង្រៀនទាំងកម្មវិធីខ្មែរ និងអង់គ្លេស។',
                    flow: {
                        title: 'មួយថ្ងៃនៅសាលា ពីការស្រង់វត្តមាន ដល់ទូរស័ព្ទអាណាព្យាបាល',
                        steps: [
                            { title: 'គ្រូស្រង់វត្តមាន', detail: 'ពេលព្រឹក និងរសៀល៖ មក យឺត មានច្បាប់ ឬអវត្តមាន។' },
                            { title: 'ការិយាល័យអនុម័ត', detail: 'បុគ្គលិកពិនិត្យតាមមុខវិជ្ជា។ ក្រោយអនុម័ត គ្រូមិនអាចកែបានទៀតទេ។' },
                            { title: 'ជូនដំណឹងអាណាព្យាបាល', detail: 'ផ្ញើសារមួយក្នុងមួយវេន ទៅកម្មវិធីទូរស័ព្ទ។' },
                            { title: 'មើលលទ្ធផលទាំងអស់គ្នា', detail: 'ផ្ទាំងព័ត៌មាន និងរបាយការណ៍ប្រចាំខែ ប្រើទិន្នន័យតែមួយ។' }
                        ]
                    },
                    modules: [
                        {
                            title: 'សិស្ស និងគ្រួសារ',
                            summary: 'សិស្សម្នាក់មានប្រវត្តិរូបតែមួយ ទោះប្ដូរថ្នាក់ សាខា ឬកម្មវិធីសិក្សា។',
                            items: [
                                { name: 'ប្រវត្តិរូបសិស្ស', detail: 'រូបថត ព័ត៌មានផ្ទាល់ខ្លួន ការចុះឈ្មោះ និងប្រវត្តិថ្នាក់ នៅកន្លែងតែមួយ' },
                                { name: 'ពិនិត្យឈ្មោះស្ទួន', detail: 'ជូនដំណឹងមុនពេលចុះឈ្មោះសិស្សដដែលពីរដង' },
                                { name: 'រៀនច្រើនកម្មវិធី', detail: 'សិស្សម្នាក់អាចរៀនទាំងកម្មវិធីខ្មែរ និងអង់គ្លេស' },
                                { name: 'ផ្ទេរថ្នាក់', detail: 'ផ្ទេរសិស្សទៅថ្នាក់ផ្សេង ដោយរក្សាពិន្ទុចាស់' },
                                { name: 'គ្រួសារសិស្ស', detail: 'ភ្ជាប់បងប្អូនទៅមាតាបិតា ឬអាណាព្យាបាលតែមួយ' },
                                { name: 'ឥរិយាបថ', detail: 'កត់ត្រាឥរិយាបថល្អ ឬមិនល្អ និងវិធានការរបស់សាលា' }
                            ]
                        },
                        {
                            title: 'វត្តមាន',
                            summary: 'គ្រូស្រង់វត្តមានបានរហ័ស ហើយការិយាល័យដឹងថាថ្នាក់ណាមិនទាន់ស្រង់។',
                            items: [
                                { name: 'ព្រឹក និងរសៀល', detail: 'ថ្នាក់ពេញមួយថ្ងៃស្រង់ពីរដង ប្រព័ន្ធជ្រើសវេនឱ្យដោយស្វ័យប្រវត្តិ' },
                                { name: 'ស្ថានភាព ៤ ប្រភេទ', detail: 'មក យឺត មានច្បាប់ និងអវត្តមាន' },
                                { name: 'ការអនុម័ត', detail: 'បុគ្គលិកពិនិត្យវត្តមាន មុនជូនដំណឹងទៅអាណាព្យាបាល' },
                                { name: 'ថ្ងៃឈប់សម្រាក', detail: 'បិទការស្រង់វត្តមាន សម្រាប់ថ្នាក់ដែលឈប់រៀននៅថ្ងៃនោះ' }
                            ],
                            reportsTitle: 'របាយការណ៍វត្តមាន',
                            reports: [
                                'សង្ខេបប្រចាំខែ',
                                'សង្ខេបតាមមុខវិជ្ជា',
                                'ប្រចាំថ្ងៃតាមមុខវិជ្ជា'
                            ]
                        },
                        {
                            title: 'ពិន្ទុ និងព្រឹត្តិបត្រ',
                            summary: 'គ្រូបញ្ចូលពិន្ទុ ប្រព័ន្ធគណនាមធ្យមភាគ ចំណាត់ថ្នាក់ និងនិទ្ទេស។',
                            items: [
                                { name: 'បញ្ចូលពិន្ទុ', detail: 'កិច្ចការផ្ទះ កិច្ចការក្នុងថ្នាក់ និងប្រឡង តាមលក្ខខណ្ឌនៃកម្រិតនីមួយៗ' },
                                { name: 'ស្កេនសន្លឹកពិន្ទុ', detail: 'ថតរូបសន្លឹកពិន្ទុសរសេរដៃ ពិន្ទុបញ្ចូលឱ្យ រួចគ្រូពិនិត្យឡើងវិញ' },
                                { name: 'ថ្ងៃផុតកំណត់ និងការរំលឹក', detail: 'កំណត់ថ្ងៃបិទ និងរំលឹកគ្រូដែលមិនទាន់បញ្ចូល តាម Telegram' },
                                { name: 'អនុម័តរបាយការណ៍', detail: 'អាណាព្យាបាលឃើញរបាយការណ៍ តែក្រោយសាលាអនុម័ត' },
                                { name: 'អនុសាសន៍របស់គ្រូ', detail: 'សរសេរអនុសាសន៍ជូនសិស្សម្នាក់ៗ និងអានមតិរបស់មាតាបិតា' },
                                { name: 'រចនាតាមសាលា', detail: 'កំណត់ឡូហ្គោ អក្សរ និងហត្ថលេខា រួចបោះពុម្ព ឬទាញយកជា Excel' }
                            ],
                            reportsTitle: 'របាយការណ៍ពិន្ទុ',
                            reports: [
                                'ប្រចាំខែ',
                                'ប្រចាំត្រីមាស',
                                'ប្រចាំឆមាស',
                                'ប្រចាំឆ្នាំ (កម្មវិធីអង់គ្លេស)',
                                'ព្រឹត្តិបត្រពិន្ទុ',
                                'សិស្សពូកែ ៥ នាក់',
                                'ទម្លាប់ការងារ'
                            ]
                        },
                        {
                            title: 'កាលវិភាគ និងប្រតិទិន',
                            summary: 'កាលវិភាគ ថ្ងៃឈប់សម្រាក និងការប្រជុំ នៅកន្លែងតែមួយ។',
                            items: [
                                { name: 'កាលវិភាគថ្នាក់', detail: 'រៀបចំកាលវិភាគប្រចាំសប្ដាហ៍ និងជូនដំណឹងពេលម៉ោងជាន់គ្នា' },
                                { name: 'គ្រូទំនេរ', detail: 'រកគ្រូដែលទំនេរនៅម៉ោងណាមួយ ពេលត្រូវការគ្រូជំនួស' },
                                { name: 'ម៉ោងសិក្សាតាមសាខា', detail: 'សាខានីមួយៗកំណត់ម៉ោងចូល ម៉ោងសម្រាក និងម៉ោងចេញ' },
                                { name: 'ថ្ងៃឈប់សម្រាក និងព្រឹត្តិការណ៍', detail: 'នាំចូលថ្ងៃឈប់សម្រាកជាតិកម្ពុជា ឬបន្ថែមដោយខ្លួនឯងតាមថ្នាក់' },
                                { name: 'ការប្រជុំ', detail: 'អញ្ជើញគ្រូ និងដឹងថាអ្នកណាចូលរួម តាមការឆ្លើយតបក្នុង Telegram' }
                            ]
                        },
                        {
                            title: 'គ្រូ និងថ្នាក់រៀន',
                            summary: 'រៀបចំឆ្នាំសិក្សាម្ដង រួចចាត់គ្រូ បន្ទប់ និងមុខវិជ្ជា។',
                            items: [
                                { name: 'ប្រវត្តិរូបគ្រូ', detail: 'ថ្នាក់ និងមុខវិជ្ជាដែលបង្រៀន ទោះនៅច្រើនសាខា' },
                                { name: 'នាំចូលពី Excel', detail: 'បន្ថែមគ្រូច្រើននាក់ក្នុងពេលតែមួយ ព្រមទាំងបង្កើតគណនីឱ្យ' },
                                { name: 'ចូលដោយ QR', detail: 'គ្រូស្កេន QR ដែលប្រើបានម្ដង ដើម្បីចូល ដោយមិនបាច់វាយពាក្យសម្ងាត់' },
                                { name: 'ថ្នាក់ និងបន្ទប់', detail: 'កំណត់កម្រិត បន្ទប់ វេន និងគ្រូបន្ទុកថ្នាក់' },
                                { name: 'មុខវិជ្ជា និងការដាក់ពិន្ទុ', detail: 'កំណត់ពិន្ទុអតិបរមា និងនិទ្ទេស រួចចម្លងទៅកម្រិតផ្សេង' }
                            ]
                        },
                        {
                            title: 'កម្មវិធីអាណាព្យាបាល',
                            summary: 'អាណាព្យាបាលតាមដានកូនតាមទូរស័ព្ទ ដោយមិនបាច់ហៅទៅសាលា។',
                            items: [
                                { name: 'ដំណឹងវត្តមាន', detail: 'ដឹងថាកូនបានមកដល់សាលា ក្នុងវេននីមួយៗ' },
                                { name: 'ប្រវត្តិវត្តមាន', detail: 'មើលវត្តមានថ្ងៃមុនៗ និងខែមុនៗ' },
                                { name: 'កាលវិភាគ', detail: 'មើលមុខវិជ្ជាដែលកូនរៀនរាល់ថ្ងៃ' },
                                { name: 'សុំច្បាប់', detail: 'សុំច្បាប់ក្នុងកម្មវិធី ហើយសាលាឆ្លើយតបតាម Telegram' },
                                { name: 'ព្រឹត្តិបត្រពិន្ទុ', detail: 'មើលលទ្ធផលដែលបានអនុម័ត តាមខែ ត្រីមាស ឬឆមាស' },
                                { name: 'មតិរបស់មាតាបិតា', detail: 'ឆ្លើយតបទៅគ្រូ ផ្ទាល់លើរបាយការណ៍' }
                            ]
                        },
                        {
                            title: 'ការគ្រប់គ្រងប្រព័ន្ធ',
                            summary: 'សាលាកំណត់ថាអ្នកណាអាចមើល ឬកែផ្នែកណាមួយនៃប្រព័ន្ធ។',
                            items: [
                                { name: 'ច្រើនសាខា', detail: 'គ្រប់គ្រងគ្រប់សាខា ក្នុងប្រព័ន្ធតែមួយ' },
                                { name: 'តួនាទី និងសិទ្ធិ', detail: 'កំណត់សិទ្ធិមើល បន្ថែម កែ ឬអនុម័ត តាមតួនាទីនីមួយៗ' },
                                { name: 'កំណត់ត្រាសកម្មភាព', detail: 'ដឹងថាអ្នកណាកែអ្វី និងនៅពេលណា' },
                                { name: 'សកម្មភាពចូលប្រើ', detail: 'ពិនិត្យថាបុគ្គលិក គ្រូ និងអាណាព្យាបាលណាខ្លះប្រើប្រព័ន្ធ' },
                                { name: 'បញ្ហា និងសំណើ', detail: 'អ្នកប្រើរាយការណ៍បញ្ហា ឬស្នើមុខងារថ្មី ក្នុងប្រព័ន្ធផ្ទាល់' },
                                { name: 'ខ្មែរ និងអង់គ្លេស', detail: 'ប្ដូរភាសាបានគ្រប់ពេល លើកុំព្យូទ័រ ឬទូរស័ព្ទ' }
                            ]
                        }
                    ]
                }
            }
        },
        // Sample text inside the project pictures (ProjectScreen.vue)
        signs: { loan: 'ប្រាក់កម្ចី', hotel: 'សណ្ឋាគារ', pos: 'ហាងលក់ទំនិញ', school: 'សាលារៀន' },
        screens: {
            loan: {
                stats: ['ឥណទានសរុប', 'ប្រមូលបាន', 'យឺត'],
                chart: 'ការផ្តល់កម្ចីប្រចាំខែ',
                names: ['សុខ ដារ៉ា', 'ចាន់ សុភា', 'ហេង វិចិត្រ', 'ម៉ៅ ស្រីនិច'],
                status: { ok: 'ល្អ', warn: 'យឺត', bad: 'ខូច' },
            },
            hotel: {
                legend: ['មានភ្ញៀវ', 'ទំនេរ', 'កំពុងសម្អាត'],
                guest: 'សុខ ដារ៉ា',
                details: ['បន្ទប់', 'យប់', 'សរុប'],
                checkIn: 'ចូលស្នាក់នៅ',
            },
            pos: {
                products: ['កាហ្វេទឹកកក', 'ទឹកសុទ្ធ', 'អង្ករ', 'នំប៉័ង', 'តែទឹកដោះគោ', 'នំខ្ចប់'],
                receipt: 'ការកុម្ម៉ង់',
                total: 'សរុប',
                pay: 'បង់ប្រាក់',
            },
            school: {
                title: 'វត្តមានថ្ងៃនេះ',
                names: ['សុខ ដារ៉ា', 'ចាន់ សុភា', 'ហេង វិចិត្រ', 'ម៉ៅ ស្រីនិច', 'គឹម រិទ្ធី'],
                className: 'ថ្នាក់ទី៩ក',
                rate: 'មានវត្តមាន',
                week: 'សប្តាហ៍នេះ',
            },
        },
        pricing: {
            badge: 'តម្លៃសេវា',
            title: 'តម្លៃច្បាស់លាស់',
            subtitle: 'ជ្រើសគម្រោងដែលសមសម្រាប់អ្នក។ គ្មានថ្លៃលាក់។',
            getStarted: 'ចាប់ផ្តើម',
            plans: {
                standard: {
                    name: 'គេហទំព័រ',
                    price: '$200',
                    period: 'ចាប់ផ្តើមពី',
                    desc: 'គេហទំព័រស្អាត និងទំនើប ដើម្បីឱ្យអាជីវកម្មរបស់អ្នកមានវត្តមានលើអ៊ីនធឺណិត។',
                    features: [
                        'ប្រើបានទាំងទូរស័ព្ទ និងកុំព្យូទ័រ',
                        'ងាយស្វែងរកលើ Google',
                        'កែអត្ថបទ និងរូបភាពដោយខ្លួនឯង',
                        'មានក្រុមការងារចាំជួយ (Support)'
                    ]
                },
                sme: {
                    name: 'គេហទំព័រ + ប្រព័ន្ធ',
                    price: '$800',
                    period: 'ចាប់ផ្តើមពី',
                    desc: 'គេហទំព័រ និងប្រព័ន្ធគ្រប់គ្រងអាជីវកម្ម ដូចជា ការលក់ ស្តុក ឬអតិថិជន។',
                    features: [
                        'គេហទំព័រ + ប្រព័ន្ធគ្រប់គ្រង',
                        'ផ្ទាំងគ្រប់គ្រងសម្រាប់ក្រុមការងារ',
                        'ភ្ជាប់ការបង់ប្រាក់ និងកម្មវិធីដែលអ្នកប្រើ',
                        'ប្រើលឿន និងរលូន',
                        'មានក្រុមការងារចាំជួយរហ័ស (Support)'
                    ]
                },
                enterprise: {
                    name: 'ប្រព័ន្ធតាមតម្រូវការ',
                    price: 'តម្លៃតាមគម្រោង',
                    period: 'សូមទាក់ទង',
                    desc: 'ប្រព័ន្ធដែលបង្កើតតាមរបៀបធ្វើការរបស់ក្រុមហ៊ុនអ្នក ជាមួយក្រុមការងារមើលថែជានិច្ច។',
                    features: [
                        'បង្កើតតាមតម្រូវការរបស់អ្នកទាំងស្រុង',
                        'ទ្រទ្រង់អ្នកប្រើច្រើនក្នុងពេលតែមួយ',
                        'សុវត្ថិភាពខ្ពស់',
                        'មានអ្នកទទួលបន្ទុកគម្រោងផ្ទាល់',
                        'បម្រុងទុកទិន្នន័យរាល់ថ្ងៃ',
                        'ម៉ាស៊ីនមេ (Server) ផ្ទាល់ខ្លួន',
                        'មានក្រុមការងារចាំជួយ ២៤/៧ (Support)'
                    ]
                }
            }
        },
        clients: {
            badge: 'មតិអតិថិជន',
            title: 'អតិថិជននិយាយអ្វី',
            reviews: {
                r1: {
                    company: 'អង្គរ អ៊ីនណូវេសិន',
                    author: 'សុខា ចាន់',
                    role: 'នាយក និងស្ថាបនិក',
                    text: "Devfin ធ្វើប្រព័ន្ធស្តុកឱ្យទំនើប។ ងាយប្រើ ហើយក្រុមជំនួយសេវាល្អណាស់។"
                },
                r2: {
                    company: 'ហាងកាហ្វេខ្មែរ',
                    author: 'បុប្ផា ដារ៉ា',
                    role: 'អ្នកគ្រប់គ្រង',
                    text: "ប្រព័ន្ធគិតលុយដែលគេធ្វើឱ្យសាខាទាំង៥ ដំណើរការល្អណាស់។ សូម្បីតែពេលមមាញឹកក៏មិនយឺតដែរ។"
                },
                r3: {
                    company: 'ភ្នំពេញ អេស្តេត',
                    author: 'វាសនា លី',
                    role: 'ភ្នាក់ងារផ្ទះ',
                    text: "គេហទំព័រលក់ផ្ទះថ្មីលឿន និងងាយប្រើលើទូរស័ព្ទ។ អតិថិជនចូលចិត្តណាស់។"
                },
                r4: {
                    company: 'មេគង្គ ឡូជីស្ទិក',
                    author: 'រិទ្ធី សំ',
                    role: 'នាយក IT',
                    text: "យើងត្រូវការប្រព័ន្ធតាមដានរថយន្ត។ Devfin ធ្វើឱ្យយើងបាន ហើយមើលទិន្នន័យបានភ្លាមៗ។"
                },
                r5: {
                    company: 'ស្រីនិច ហ្វេហ្សិន',
                    author: 'ស្រី និច',
                    role: 'អ្នកលក់អនឡាញ',
                    text: "ខ្ញុំផ្លាស់ពី Facebook មកលក់តាមគេហទំព័រផ្ទាល់ខ្លួន។ ការលក់កើនឡើងទ្វេដង។"
                },
                r6: {
                    company: 'ស្មាត អេឌូ ខេមបូឌា',
                    author: 'ពិសិដ្ឋ ជា',
                    role: 'នាយកសាលា',
                    text: "ប្រព័ន្ធគ្រប់គ្រងសិស្សជួយយើងតាមដានវត្តមាន និងពិន្ទុងាយស្រួល។ សន្សំពេលច្រើន។"
                },
                r7: {
                    company: 'សៀមរាប ត្រាវែល',
                    author: 'លក្ខិណា ង៉េត',
                    role: 'អ្នកដឹកនាំទេសចរណ៍',
                    text: "ប្រព័ន្ធកក់របស់គេភ្ជាប់ល្អជាមួយ ABA។ ពិតជាអ្វីដែលយើងត្រូវការ។"
                },
                r8: {
                    company: 'ក្រមា ឌីជីថល',
                    author: 'ដារ៉ា វង្ស',
                    role: 'ប្រធានផ្នែកទីផ្សារ',
                    text: "មានជំនាញច្បាស់ និងទាន់ពេល។ គេជួយយើងធ្វើប្រព័ន្ធទីផ្សារស្វ័យប្រវត្តិដ៏ល្អ។"
                }
            }
        },
        team: {
            badge: 'ក្រុមការងារ',
            title: 'ជួបក្រុមយើង',
            subtitle: 'អ្នកជំនាញដែលប្តេជ្ញាផ្តល់សេវាល្អបំផុត',
            members: {
                lykoura: {
                    name: 'ឡេង លីគូរ៉ា',
                    role: 'Founder, DevOps, Web Developer',
                    desc: 'ស្ថាបនិក Devfin។ អ្នកសរសេរកូដ Full-stack (Vue, Laravel, ASP.NET) និងគ្រប់គ្រង Server និងការដាក់ប្រព័ន្ធឱ្យដំណើរការ។'
                },
                tela: {
                    name: 'ទាង តេលា',
                    role: 'Web Developer',
                    desc: 'អ្នកសរសេរកូដ Full-stack ជំនាញ Vue និង Laravel'
                },
                theang: {
                    name: 'ធា ចាន់ធៀង',
                    role: 'Co-Founder, Web Developer',
                    desc: 'អ្នកសរសេរកូដ Full-stack ជំនាញ Vue និង Laravel'
                },
            }
        },
        footer: {
            desc: 'បង្កើតដំណោះស្រាយបច្ចេកវិទ្យាសម្រាប់អាជីវកម្ម។ ប្រព័ន្ធដែលរីកចម្រើនជាមួយអ្នក។',
            services: 'សេវាកម្ម',
            items: {
                web: 'គេហទំព័រ',
                mobile: 'កម្មវិធីទូរស័ព្ទ',
                db: 'ប្រព័ន្ធទិន្នន័យ'
            },
            connect: 'ទំនាក់ទំនង',
            company: 'ក្រុមហ៊ុន',
            backToTop: 'ត្រឡប់ទៅលើ',
            copyright: '© {year} Devfin. រក្សាសិទ្ធិ។'
        }
    }
}