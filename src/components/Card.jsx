import React from 'react' 
import {Bookmark} from'lucide-react'
const card = (props) => {
  return (
    
    
      <div className="card">
        <div className="top">
          <img src={props.logo} alt="" />
          <button>SAVE<Bookmark size={10} /></button>
        </div>
        <div className="centre">
          <h3>{props.company}<span>{props.posted}</span></h3>
          <h2>{props.post}</h2>
          <h5><span>{props.tag1}</span> <span>{props.tag2}</span></h5>
        </div>
        <div className="footer">
            <div>
            
                <h3>
                  {props.pay}
                </h3>
                <p>{props.location}</p>
              </div>  
              <div><button>Apply Now</button></div>
           
        </div>
      </div>
    
  )
}

export default card
