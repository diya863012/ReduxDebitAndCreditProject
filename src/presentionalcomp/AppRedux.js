
import React, { Component } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default class AppRedux extends Component {
  state = {
    userInputAmt: 0
  };

  componentDidMount() {
    console.log('Props in AppRedux:', this.props);
  }

  render() {
    return (

      <div style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1611218796634-5f4323f5d83b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTU4fHxzaW1wbGViYWNrZHJvdW5kaW1hZ2VzfGVufDB8fDB8fHww")',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: 'grey'

      }}>
        <h1 style={{ marginLeft: '400px', color: 'white' }}>Debit and Credit Application</h1>
        <div style={{ width: '650px', backgroundColor: 'lightblack', borderRadius: '10px', marginTop: '100px', marginLeft: '400px', height: '200px' }} className={'col-5 offset-1 card'}>
          <br />
          <table>
            <tbody>
              <tr>
                <th><h2>Your account has: </h2></th>
                <td>
                  <h3>
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'INR'
                    }).format(this.props.pAccountBalance ?? 10000)}
                  </h3>
                </td>
              </tr>
              <tr>
                <th><h4>Enter the amount for transaction:</h4> </th>
                <td>
                  <input
                    onChange={(e) =>
                      this.setState({ userInputAmt: Number(e.target.value) })
                    }
                    type='number'
                    className={'form-control'}
                  />
                </td>
              </tr>
              <tr>
                <td>
                  <button style={{ margin: '10px', width: '120px' }}
                    onClick={() => {
                      if (typeof this.props.debit === 'function') {
                        this.props.debit(this.state.userInputAmt);
                      } else {
                        console.error('Debit function is missing');
                      }
                    }}
                    className={'btn btn-primary'}
                  >
                    Debit
                  </button>
                </td>
                <td>
                  <button style={{ margin: '10px', width: '120px' }}
                    onClick={() => this.props.credit(this.state.userInputAmt)}
                    className={'btn btn-success'}
                  >
                    Credit
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
          <br />
        </div>
      </div>
    );
  }
}
