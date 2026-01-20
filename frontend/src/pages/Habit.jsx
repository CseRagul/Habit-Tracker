import {React } from 'react';
import HabitForm from '../components/HabitForm.jsx';
import HabitTable from '../components/HabitTable.jsx';
const Habit = () => {
    return (
        <>
               <h1>Welcome to Habit Tracker</h1>
               <p>Track your daily habits and build positive routines.</p>
               <button>Get Started</button>
                <HabitForm />
                <HabitTable />



        </>
    );
};
export default Habit;