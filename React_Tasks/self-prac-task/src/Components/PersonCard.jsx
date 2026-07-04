function PersonCard({ cardData }) {
  return (
  
  <div className="flex justify-start gap-8 items-center  p-5 rounded-xl w-full mt-8 ">
    {
    cardData.map((elem)=>{
     return  <div className="card shadow-lg shadow-cyan-200  hover:scale-[1.03]  shadow-lg hover:shadow-2xl  transition-all duration-300">
      <img src={elem.image} alt={elem.name} className="card-img" />

      <div className="card-content">
        <h2>{elem.name}</h2>
        <h4>{elem.profession}</h4>
        <p>{elem.bio}</p>
      </div>
    </div> 
        
    })


  }
  </div>

    
  );
}

export default PersonCard;