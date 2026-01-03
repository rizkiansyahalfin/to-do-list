import React, { useState } from 'react';
import styles from './Todo.module.css';

interface TodoFormProps {
    onAdd: (text: string) => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({ onAdd }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (trimmed) {
            onAdd(trimmed);
            setInput('');
        }
    };

    return (
        <form className={styles.form} onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="New todo input"
            />
            <button type="submit" className={styles.addButton} disabled={!input.trim()}>
                Add Task
            </button>
        </form>
    );
};
