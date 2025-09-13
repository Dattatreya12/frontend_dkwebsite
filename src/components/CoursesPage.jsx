import React from "react";

const courses = [
  { id: 1, name: "NodeJS", image: "https://img.icons8.com/color/96/nodejs.png" },
  { id: 2, name: "ReactJS", image: "https://img.icons8.com/color/96/react-native.png" },
  { id: 3, name: "Angular", image: "https://img.icons8.com/color/96/angularjs.png" },
  { id: 4, name: "VueJS", image: "https://img.icons8.com/color/96/vue-js.png" },
  { id: 5, name: "Python", image: "https://img.icons8.com/color/96/python.png" },
  { id: 6, name: "C#", image: "https://img.icons8.com/color/96/c-sharp-logo.png" },
  { id: 7, name: "Java", image: "https://img.icons8.com/color/96/java-coffee-cup-logo.png" },
  { id: 8, name: "SQL", image: "https://img.icons8.com/fluency/96/database.png" },
];

const CoursesPage = () => {
  return (
    <div className="container mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">Our Courses</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col justify-between transform hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            {/* Image */}
            <div className="flex justify-center items-center bg-gray-50 p-6">
              <img
                src={course.image}
                alt={course.name}
                className="w-24 h-24 object-contain"
              />
            </div>

            {/* Title + Button */}
            <div className="p-6 flex flex-col flex-grow justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-800 tracking-wide mb-4">{course.name}</h3>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition">
                Enroll
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;
