const Home = (props)=>{
    const{ name, lastname}=props;
    const list1=[
        {id:1, name:aayush},
        {id:2, name:krishna}
    ];
    return(
        <>
        <h1>Home {name} {lastname}</h1>
        <ul>
            { list1.map((item, index)=>(
               <li key={item.id}>{item.name}</li> 
            ))}
        </ul>
        </>
    )
}
export default Home;