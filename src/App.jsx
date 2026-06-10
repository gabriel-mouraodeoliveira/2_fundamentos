import Welcome from './components/Welcome'
import BomDia from './components/BomDia'

import './App.css'
import Pai from './components/Pai';
import Cachorro from './components/Cachorro';
import Counter from './components/Counter';
import UserInfoForm from './components/UserInfoForm';
import PaiFunction from './components/PaiFunction';
import Form from './components/Form';
import RenderCondicional from './components/RenderCondicional';
import LoginButton from './components/LoginButton';
import Warning from './components/Warning';
import NumberList from './components/NumberList';
import BotaoEstilizado from './components/BotaoEstilizado';
import BotaoAzul from './components/BotaoAzul';
import Greeeting from './components/Greeeting';
import CounterEx from './components/CounterEx';
import Tasklist from './components/Tasklist';
import CounterTeste from './components/CounterTeste';



function App() {
  const tasks = [
    { id: 1, text: 'Estudar React' },
    { id: 2, text: 'Fazer exercícios' },
];

  return (
    <>
      <Welcome />
      <BomDia />
      <Pai />
      <Cachorro nome="Shark" raca="Labrador" />
      <Counter />
      <UserInfoForm />
      <PaiFunction /> 
      <Form />
      <RenderCondicional user="Gabriel"/>
      <LoginButton loggedIn={false} />
      <Warning warning={null}/>
      <NumberList numbers={[1, 2, 3, 4, 5]} />
      <BotaoEstilizado />
      <BotaoAzul />
      <Greeeting name="Gabriel" />
      <CounterEx />
      <Tasklist tasks={tasks}  />
      <CounterTeste />
    </>
    );
}


export default App
