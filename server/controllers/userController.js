import Course from "../models/Course.js";
import Purchase from "../models/Purchase.js";
import User from "../models/User.js";

// Get User Enrolled Courses
export const getUserEnrolledCourses = async (req, res) => {
    try {
        const userId = req.auth.userId;
        const user = await User.findById(userId).populate('enrolledCourses');
        res.json({ success: true, enrolledCourses: user.enrolledCourses });
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// Purchase Course (Mock)
export const purchaseCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const { userId } = req.auth;

        const user = await User.findById(userId);
        const course = await Course.findById(courseId);

        if (!user || !course) {
            return res.json({ success: false, message: "User or Course not found" });
        }

        if (user.enrolledCourses.includes(courseId)) {
            return res.json({ success: false, message: "Already enrolled" });
        }

        const newPurchase = new Purchase({
            userId,
            courseId,
            amount: course.coursePrice,
            status: 'completed'
        });

        await newPurchase.save();

        // Update User Enrolled Courses
        await User.findByIdAndUpdate(userId, {
            $push: { enrolledCourses: courseId }
        });

        // Update Course Enrolled Students
        await Course.findByIdAndUpdate(courseId, {
            $push: { enrolledStudents: userId }
        });

        res.json({ success: true, message: "Course Purchased Successfully" });

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}
