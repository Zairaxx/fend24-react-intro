function CourseDescription () {

    const courseName = "Javascript 3"
    const courseWeeks = 6;
    // const courseContents = ["React","React router", "Redux", "React Context"];
    
    return(
        <div>
            <h2 className="heading">Kursbeskrivning</h2>
            <h3>Kursnamn: {courseName}</h3>
            <h3>Kurslängd: {courseWeeks} veckor</h3>
            <h3>Kursinnehåll</h3>
            <ul>
                <li>React</li>
                <li>React Router</li>
                <li>Redux</li>
                <li>React Context</li>
            </ul>
        </div>
    )
}

export default CourseDescription