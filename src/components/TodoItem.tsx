import React from 'react';
import type { Todo } from '../types';
import styles from './Todo.module.css';

interface TodoItemProps {
    todo: Todo;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
    return (
        <li className={styles.item}>
            <div
                className={styles.itemContent}
                onClick={() => onToggle(todo.id)}
                role="checkbox"
                aria-checked={todo.completed}
            >
                <div className={`${styles.checkbox} ${todo.completed ? styles.checked : ''}`}>
                    {todo.completed && <span className={styles.checkmark}>✓</span>}
                </div>
                <span className={`${styles.text} ${todo.completed ? styles.completed : ''}`}>
                    {todo.text}
                </span>
            </div>
            <button
                className={styles.deleteBtn}
                onClick={(e) => {
                    e.stopPropagation();
                    onDelete(todo.id);
                }}
                aria-label="Delete todo"
            >
                ✕
            </button>
        </li>
    );
};
