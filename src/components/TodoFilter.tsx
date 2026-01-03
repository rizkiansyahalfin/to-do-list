import React from 'react';
import type { FilterType } from '../types';
import styles from './Todo.module.css';

interface TodoFilterProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    itemsLeft: number;
}

export const TodoFilter: React.FC<TodoFilterProps> = ({ currentFilter, onFilterChange, itemsLeft }) => {
    const filters: FilterType[] = ['all', 'active', 'completed'];

    return (
        <div className={styles.filterContainer}>
            <span className={styles.stats}>{itemsLeft} items left</span>
            <div className={styles.filterGroup}>
                {filters.map((filter) => (
                    <button
                        key={filter}
                        className={`${styles.filterBtn} ${currentFilter === filter ? styles.active : ''}`}
                        onClick={() => onFilterChange(filter)}
                    >
                        {filter.charAt(0).toUpperCase() + filter.slice(1)}
                    </button>
                ))}
            </div>
        </div>
    );
};
