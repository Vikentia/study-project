import React from 'react'
import axios from 'axios'

class LifecycleComponent extends React.Component {
    constructor(props) {
        super(props)
        this.state = {
            tasks: [],
            count: 0
        }
        this.increase = this.increase.bind(this)
    }
    increase() {
        this.setState({ ...this.state, count: this.state.count + 1 })
    }

    componentDidMount() {

        const options = {
            headers: {
                Accept: "application/json",
                Authorization: 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImtpdGthdEBleC5jb20iLCJpZCI6MTY1NCwiaWF0IjoxNzUyNDI5Mzk2fQ.W9gqEoeG6uv5Thp_P9zJx9W88EM6wx50XkVf5E1a7K0'
            },
        }

        axios
            .get('https://todo-redev.herokuapp.com/api/todos', options)
            .then(res => this.setState({ tasks: res.data }))
            .catch(error => console.log(error.message))
    }

    componentDidUpdate(prevProps, prevState) {
        console.log('Компонент был обновлен, счетчик: ', this.state.count);

    }
    shouldComponentUpdate(nextProps, nextState) {
        return nextState.count % 2 === 0
    }
    componentWillUnmount() {
        console.log('Компонент будет удален');

    }

    render() {
        console.log(this.state.tasks)
        return (

            <>
                <p>Задания</p>
                <ul>
                    {this.state.tasks.map((el, i) => <li key={i}>{el.title}</li>)}
                </ul>
                <p>Счетчик: {this.state.count}</p>
                <button onClick={this.increase}>+1</button>
            </>
        )
    }
}

export default LifecycleComponent