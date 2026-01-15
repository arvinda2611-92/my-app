const TaskForm = ({ onAdd }) => {
    const [title, setTitle] = useState("");

    const submitHandler = () => {
        onAdd({ id: Date.now(), title, completed: false });
        setTitle("");
    };

    return (
        <>
            <input value={title} onChange={e => setTitle(e.target.value)} />
            <button onClick={submitHandler}>Add</button>
        </>
    );
};
export default TaskForm;