import './App.css';
import { useState, useCallback, useMemo } from 'react';
import UserList from './components/UserList';

const usersList = [
  { id: 1, name: 'Artem' },
  { id: 2, name: 'Alice' },
  { id: 3, name: 'Astemir' },
];

function App() {
  const [filter, setFilter] = useState('');

  const filterUsers = useCallback(
    (text) => usersList.filter((user) => user.name.toLowerCase().includes(text.toLowerCase())),
    [],
  );

  const filteredUsers = useMemo(() => filterUsers(filter), [filter, filterUsers]);

  return (
    <>
      <main className="py-8">
        <section>
          <div className="container max-w-4xl prose">
            <h1>React Homework 15</h1>

            <h2>Задача 1: Оптимизация списка фильтрации</h2>
            <input type="text" value={filter} onChange={(event) => setFilter(event.target.value)} />
            <UserList users={filteredUsers} />
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
