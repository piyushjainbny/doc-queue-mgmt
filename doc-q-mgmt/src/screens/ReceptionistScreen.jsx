import {useState,useEffect} from 'react';
import '../App.css';
import axios from 'axios'
const ReceptionistScreen=()=>{
const [data,setData]=useState([])
//getting appointments from the server
useEffect(()=>{
  axios.get('http://localhost:5000/getappointments')
  .then(res=>setData(res.data))
  .catch(err=>console.error(err))
},[])

  return(
    <div className='receptionist-screen'>
        <div className='recep-bar'>
       
          <button>Queue</button>
          <button>Appointments</button>
        </div>
        <div style={{marginLeft:'10px'}}>
        <h2 style={{margin:'10px',fontWeight:"500"}}>Queue Management</h2>
        <p style={{margin:'10px',color:'gray'}}>Monitor and manage patient flow</p>
        </div>
        <div className='arrays-container' style={{marginTop:"20px"}}>
          <div className='array-container'>
             <h3 style={{fontWeight:'500'}}>Waiting</h3>
              <div>
                {data.map(doctor=>(
                <div className="tile" key={doctor.id}>
                  <div style={{display:"flex", flexDirection:"row",alignItems:'center'}}>
                  <div className='circle-initial'>R</div>
                  <p>{doctor.name}</p>
                  </div>
                  <p style={{margin:'20px 0 20px 0'}}>{doctor.fee}</p>
                  <div>
                    <button>Check-in</button>
                  </div>
                </div>
              ))}
              </div>
          </div>
          <div className='array-container'>
            <h3 style={{fontWeight:'500'}}>Checked-in</h3>
            
          </div>
          <div className='array-container'>
            <h3 style={{fontWeight:'500'}}>In Consultation</h3>
          </div>
          <div className='array-container'>
            <h3 style={{fontWeight:'500'}}>Completed</h3>
          </div>
        </div>
    </div>
  )
}

export default ReceptionistScreen