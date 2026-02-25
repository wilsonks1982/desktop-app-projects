import React, {Component} from 'react';
import {connect} from 'react-redux'; 
import { applySpec } from 'ramda';
import { PrimeIcons } from 'primereact/api';
import { TabView,TabPanel } from 'primereact/tabview';

import { betTransactionsSelector, cashierTransactionsSelector, noWinTransactionsSelector, winTransactionsSelector } from '../../store/selectors';
import { Container } from './style';
import CashRecordsTable from './components/CashRecordsTable';
import BetRecordsTable from './components/BetRecordsTable';
import WinRecordsTable from './components/WinRecordsTable';


class Transactions extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
                
		return <Container style={{paddingLeft: "14px",fontWeight: "900", color: "purple",fontSize: "24px"}} >
			<TabView style={{fontSize: '20px'}} activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel leftIcon= {PrimeIcons.LIST} header="Banking">
					<CashRecordsTable />
				</TabPanel>
				<TabPanel leftIcon={PrimeIcons.LIST} header="Bets">
					<BetRecordsTable />
				</TabPanel>
				<TabPanel  leftIcon={PrimeIcons.LIST} header="Wins">
					<WinRecordsTable />
				</TabPanel>

			</TabView>
		</Container>
	}
}



const mapStateToProps = applySpec({
    cashierTransactions: cashierTransactionsSelector,
	betTransactions: betTransactionsSelector,
	winTransactions: winTransactionsSelector,
	noWinTransactions: noWinTransactionsSelector,
  });

export default connect(mapStateToProps)(Transactions);