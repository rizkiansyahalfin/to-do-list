import React from 'react';
import type { Todo } from '../types';
import { TodoItem } from './TodoItem';
import styles from './Todo.module.css';

interface TodoListProps {
    todos: Todo[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onDelete }) => {
    if (todos.length === 0) {
        return <div className={styles.emptyState}>No items found.</div>;
    }

    return (
        <ul className={styles.list}>
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </ul>
    );
};
