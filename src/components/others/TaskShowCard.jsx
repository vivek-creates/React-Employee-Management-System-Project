import React from 'react'
import AcceptedTask from '../TaskList/AcceptedTask'
import NewTask from '../TaskList/NewTask'
import CompletedTask from '../TaskList/CompletedTask'
import FailedTask from '../TaskList/FailedTask'

const TaskShowCard = ({ data }) => {
    console.log(data);
    return (
        <div className='mt-10 overflow-auto flex flex-col gap-2'>
            {data.tasks.map((e, idx) => {
                if (e.completed) {
                    return <CompletedTask data={e} key={idx} />
                }

                if (e.newTask) {
                    return <NewTask data={e} key={idx} />
                }

                if (e.failedTask) {
                    return <FailedTask data={e} key={idx} />
                }

                if (e.active) {
                    return <AcceptedTask data={e} key={idx} />
                }
            })}
        </div>
    )
}

export default TaskShowCard