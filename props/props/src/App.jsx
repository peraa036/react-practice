import Student from './Student.jsx';
function App() {
    return(
      <>
        <Student name="Peckie" age={27} isStudent={true}/>
        <Student name="Tammy" age={22} isStudent={false}/>
        <Student name="Nicky" age={25} isStudent={true}/>
        <Student name="Micky" age={24} isStudent={false}/>
        <Student />
      </>
    );
}

export default App
