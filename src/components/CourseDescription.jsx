function CourseDescription ({myData}) {
    // const {myData} = props;

    const {courseName, courseWeeks, courseContents} = myData;

    return(
        <div>
            <h2 className="heading">Kursbeskrivning</h2>
            <h3>Kursnamn: {courseName} </h3>
            <h3>Kurslängd: {courseWeeks} veckor</h3>
            <h3>Kursinnehåll</h3>
            <ul>
                {courseContents.map(course => <li>{course}</li>)}
            </ul>
        </div>
    )
}

export default CourseDescription