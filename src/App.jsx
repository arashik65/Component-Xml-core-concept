import './App.css';
import ToDo from './Todo';
import Actor from './Actor';
import singer from './singer';
import Singer from './singer';
import Library from './Libary';
function App() {
//using array
// const actors =['Bappa Raj', 'Omar sunny', 'salman sha','jashim','Anwar','Razzak'];

const singers=[
  {id:1, name:'Dr.Mahfuz',age:68},
  {id:3, name:'Tahsan',age:45},
  {id:3, name:'shuvro Deb',age:57}
];


const books=[
    {id:1,name: "physics", price:250},
    {id:2,name: "Chemistry", price:250},
    {id:3,name: "Math", price:250},
    {id:4,name: "Biology", price:250}

];




  //  const time =50;

  return (
    <>
      <h1>React core concepts</h1>
      <Library books={books}></Library>
      
      {
        singers.map(singer=> <Singer key={singer.id} singer={singer}></Singer>)
      }

      {/* {
        actors.map(actor=> <Actor actor={actor}></Actor>)
      } */}

       {/* <ToDo
        task="Learn React" 
        isDone={true} 
        time={time}></ToDo>
       <ToDo task="Revise JS" isDone={false}></ToDo>
       <ToDo task="Take a shower" isDone={true} time=""></ToDo> */}


      {/* <Student></Student>
      <Student></Student>
      <Person></Person>
      <Developer name="Mozumder" tech="JS"></Developer>
      <Developer name="Rajon" tech="Python"></Developer>
      <Developer name="Shabana" tech="java"></Developer>
      <Player name="tamim" runs="50000"></Player>
      <Player name="mushi" runs="50000"></Player>
      <Salami event="Roja Eid" ammount="20"></Salami>
      <Salami event="Graduation"></Salami> */}
      


      {/* <pet></pet>
      <Person></Person>
      <Sports></Sports>  
      <Person></Person>  
      <Person></Person> 
      <Sports></Sports>  */}
    </>
  )
}


function Salami({event,ammount=0}){
  return(
    <div className="student">
   <p>Salami For: {event}</p>
   <p>Amount: {ammount}</p>
    </div>
  )
}

// const {name,runs} ={name:"Tamim", runs:'5000'}
function Player( {name,runs}){
  return(
    <div className='student'>
      <h3>Name: {name}</h3>
      <p>Runs: {runs} </p>
    </div>
  )
}

//destructing
// const {name,tech} = {name: 'Mozumder', tech: 'JS'}

function Developer(props){
  console.log(props);
  return(
    <div style={{
      border:'2px solid green',
      borderRadius:'20px'
    }}>
      <h3>Developer: {props.name} </h3>
      <p>Technology: {props.tech} </p>
    </div>
  )
}

function Person(){
  const age = 17;
  const name = 'jolil';

  const personaStyle ={
     color:'red',
     textAlign: 'right'
  }
  return(
    <p id='' title='tooltip' style={personaStyle}>I am a person: {name} {age}</p>
  )
}
function Student(){
  return(
    <div className="student">
      <p>Name:</p>
      <p>Dept:</p>
    </div>
  )
}
function Pet(){
  return(
    <p>Cat</p> 
  )
}

function Sports(){
  return(
    <div>
      <h3>Cricket</h3>
      <ul>
        <li>kola</li>
        <li>komla</li>
      </ul>
      <p>playing and losing</p>
    </div>
  )
}

export default App
