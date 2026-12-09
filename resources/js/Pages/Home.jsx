import React from 'react'
import Navbar from '@/Components/Navbar'
function Home({students,good}) {
  return (
    <>
      <Navbar />
      <h2>Hello</h2>
      {/* {console.log(p)} */}
      <ul>
        {good.map((x) => (<li>{x}</li>)


        )}
         
      </ul>
      <br />
      {students.map((student) => (
        <>
        <table border={1}>
          <th>
            
        <li> {student.name}</li>
        <li> {student.email}</li>
        
        </th>
        </table>
        </>
         

      ))}
    </>
  )
}

export default Home