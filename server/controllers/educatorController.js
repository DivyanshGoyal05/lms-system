import Course from "../models/Course.js";
import User from "../models/User.js";

// Get Educator Dashboard Data
export const educatorDashboardData = async (req, res) => {
    try {
        const educatorId = req.auth.userId;
        const courses = await Course.find({ educator: educatorId });
        const totalCourses = courses.length;

        const courseIds = courses.map(course => course._id);

        // Calculate Total Earnings from Purchases
        // Note: In a real app, we'd query the Purchase collection. 
        // For now, we can estimate based on enrolled students if we don't have a direct link yet, 
        // but let's assume we want to sum up the price of courses sold.
        // A better way is to fetch purchases where courseId is in courseIds.

        // Let's stick to the frontend requirement: "enrolledStudentsData" and "totalEarnings"

        const dashboardData = {
            totalEarnings: 0,
            enrolledStudentsData: [],
            totalCourses
        };

        for (const course of courses) {
            dashboardData.totalEarnings += course.enrolledStudents.length * (course.coursePrice - (course.coursePrice * course.discount / 100));

            for (const studentId of course.enrolledStudents) {
                const student = await User.findById(studentId);
                if (student) {
                    dashboardData.enrolledStudentsData.push({
                        courseTitle: course.courseTitle,
                        student: student
                    });
                }
            }
        }

        res.json({ success: true, dashboardData });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Add New Course
export const addCourse = async (req, res) => {
    try {
        const { courseTitle, courseDescription, coursePrice, discount, courseContent } = req.body;
        const educatorId = req.auth.userId;

        // Basic validation
        if (!courseTitle || !courseDescription || !coursePrice || !courseContent) {
            return res.json({ success: false, message: "Missing Details" });
        }

        const newCourse = new Course({
            courseTitle,
            courseDescription,
            coursePrice,
            discount,
            courseContent,
            educator: educatorId,
            enrolledStudents: []
        });

        await newCourse.save();
        res.json({ success: true, message: "Course Added Successfully" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
