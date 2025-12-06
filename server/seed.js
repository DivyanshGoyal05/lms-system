import 'dotenv/config';
import connectDB from "./configs/mongodb.js";
import Course from "./models/Course.js";
import User from "./models/User.js";

const seedData = async () => {
    try {
        await connectDB();

        // Create a dummy educator if not exists
        let educator = await User.findOne({ email: "educator@example.com" });
        if (!educator) {
            educator = await User.create({
                _id: "educator_123",
                name: "Demo Educator",
                email: "educator@example.com",
                imageUrl: "https://via.placeholder.com/150"
            });
            console.log("Educator created");
        }

        const courses = [
            {
                courseTitle: "Introduction to JavaScript",
                courseDescription: "<h2>Learn the Basics of JavaScript</h2><p>JavaScript is a versatile programming language that powers the web.</p>",
                coursePrice: 49.99,
                isPublished: true,
                discount: 20,
                courseContent: [
                    {
                        chapterId: "chapter1",
                        chapterOrder: 1,
                        chapterTitle: "Getting Started",
                        chapterContent: [
                            {
                                lectureId: "lecture1",
                                lectureTitle: "What is JavaScript?",
                                lectureDuration: 16,
                                lectureUrl: "https://youtu.be/CBWnBi-awSA",
                                isPreviewFree: true,
                                lectureOrder: 1
                            }
                        ]
                    }
                ],
                educator: educator._id,
                courseThumbnail: "https://img.youtube.com/vi/CBWnBi-awSA/maxresdefault.jpg"
            },
            {
                courseTitle: "Advanced Python Programming",
                courseDescription: "<h2>Deep Dive into Python</h2><p>Master advanced Python concepts.</p>",
                coursePrice: 79.99,
                isPublished: true,
                discount: 15,
                courseContent: [],
                educator: educator._id,
                courseThumbnail: "https://img.youtube.com/vi/HdLIMoQkXFA/maxresdefault.jpg"
            }
        ];

        await Course.deleteMany({}); // Clear existing courses
        await Course.insertMany(courses);
        console.log("Database Seeded Successfully");
        process.exit();

    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedData();
