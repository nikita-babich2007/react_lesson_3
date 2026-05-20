import { useEffect, useState } from "react";

export default function DeletionTimer({setIsActive}) {
    const [list, setList] = useState(['Fix login bug', 'Write unit tests', 'Code review PR#12', 'Update README', 'Deploy to staging']);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        console.log('🟢 mounted')

        return () => {
            console.log('🔴 destroyed')
        }
    }, []);

    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setInterval(() => {
                setList(prevList => prevList.slice(0, -1));
            }, 1000);
        }
        return () => clearInterval(timer);
    }, [isRunning]);

    useEffect(() => {
        let timeout;
        if (list.length === 0) {
            timeout = setTimeout(() => {
                setIsActive(false);
            }, 3000);
        }
        return () => clearTimeout(timeout);
    }, [list.length]);

    return (
        <>
            {list.length > 0 ? (
                <ul>
                    {list.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            ) : <p>Всі задачі виконано, компонент закриється через 3с...</p>}

            <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? "Зупинити" : "Запустити"}
            </button>
        </>
    )
}