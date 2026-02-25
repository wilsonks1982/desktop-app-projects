import React, {Component} from 'react';
import {connect} from 'react-redux'; 
import { applySpec } from 'ramda';

import { TabView,TabPanel } from 'primereact/tabview';

import LiveHistoryTab from './LiveHistoryTab';
import { 
    betTransactionsSelector, 
    noWinTransactionsSelector, 
    winTransactionsSelector, 
	gameTransactionsSelector
} from '../../store/selectors';
import { Container } from './style';


class TransactionsPage extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
		return <Container>
			<TabView activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel leftIcon="pi pi-fw pi-list" header="All">
					<LiveHistoryTab transactions={this.props.gameTransactions}></LiveHistoryTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Bets">
					<LiveHistoryTab transactions={this.props.betTransactions}></LiveHistoryTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Wins">
					<LiveHistoryTab transactions={this.props.winTransactions}></LiveHistoryTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="NoWin">
					<LiveHistoryTab transactions={this.props.noWinTransactions}></LiveHistoryTab>
				</TabPanel>


			</TabView>
		</Container>
	}
}



const mapStateToProps = applySpec({
    gameTransactions: gameTransactionsSelector,
	betTransactions: betTransactionsSelector,
	winTransactions: winTransactionsSelector,
	noWinTransactions: noWinTransactionsSelector,
  });

export default connect(mapStateToProps)(TransactionsPage);