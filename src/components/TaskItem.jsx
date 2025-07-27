import React from 'react'

const TaskItem = ({task, key}) => {
    console.log('Rerender', task);
     
  return (
    <li key={key}>{task}</li>
  )
}

export default React.memo(TaskItem)