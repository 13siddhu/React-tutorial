import React, { Component } from 'react';
class Counter extends Component {
    state = { 
        count: 0      
     };

     handleIncreament = () =>{
        this.setState({count: this.state.count + 1});        
     };


    render() { 
        return (
        <div style={{backgroundColor: 'red', padding: '20px', textAlign: 'center'}}>
            <span>{this.state.count}</span>
            <button onClick={this.handleIncreament}>Increament</button>
        </div>
        );
    }
}
 
export default Counter;