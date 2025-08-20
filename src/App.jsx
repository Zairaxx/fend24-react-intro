import './App.css'
import CourseDescription from './components/CourseDescription'
import CourseImage from './components/CourseImage'
function App() {

    const courses = [{
      courseName: "Javascript 3",
      courseWeeks: 6,
      courseContents: ["React","React router", "Redux", "React Context"]
    }, {
      courseName: "Interaktion med CMS",
      courseWeeks: 5,
      courseContents: ["Strapi CMS", "Backend", "Frontend"]
    }]

  return (
    <div>
      <h1>FEND24 - React Intro</h1>
      <CourseImage/>
      {courses.map(course => <CourseDescription myData={course}/>)}
    </div>
  )
}

export default App
