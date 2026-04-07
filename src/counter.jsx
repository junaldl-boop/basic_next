import {useState} from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);
  const[name, setName] = useState('');  
  return (
    
    <div>
      <p>You clicked {count} times</p>
      <p>Hello, {name}!</p>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
};

export default Counter;