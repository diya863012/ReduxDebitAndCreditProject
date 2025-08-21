
import { connect } from 'react-redux';
import AppRedux from '../presentionalcomp/AppRedux';
import { creditAction, debitAction } from '../store/redux';

const mapStateToProps = (state) => ({
  pAccountBalance: state.accountBalance
});

const mapDispatchToProps = (dispatch) => ({
  debit: (amt) => dispatch(debitAction(amt)),
  credit: (amt) => dispatch(creditAction(amt))
});

export default connect(mapStateToProps, mapDispatchToProps)(AppRedux);
