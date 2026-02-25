import React, { Component } from "react";
import { connect } from "react-redux";
import classNames from "classnames";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Button } from "primereact/button";
import { Dialog } from "primereact/dialog";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from 'primereact/toast';

import { applySpec } from "ramda";
import { playersSelector } from "../../../store/selectors";

import playersActions from "../../../store/actions/players";
import { playersBalanceAdd, playersBalanceRemove } from "../../../store/slices/admin/playersSlice";
import { cx } from "@emotion/css";
import { AddMoneyClass } from "../style";
import { AddMoneyDialogHeader, Offline, Online, WithdrawMoneyDialogHeader } from "./style";
import { HStack } from "@chakra-ui/react";

class BankingAccountTab extends Component {
  constructor() {
    super();
    this.state = {
      selectedPlayer: null,
      player: null,
      amount: 0,
      currencyType: "₹",
      displayCreditDialog: false,
      displayDebitDialog: false,
    };
  }

  onSubmitDeposit = () => {
    this.props.addMoney({
        MessageType: "DEPOSIT_REQ",
        clientIp: this.state.player.client_ip,
        uid: this.state.player.uid,
        amount: this.state.amount,
    });

    const detailStr = "User:" + this.state.player.nickname + " Amount:" + this.state.amount 

    this.toast.show({severity:'info', summary: 'Deposit Request Sent', detail:detailStr, life: 3000});

    this.setState({
      player: null,
      amount: 0,
      displayCreditDialog: false,
    });

  };

  onSubmitWithdraw = () => {
    this.props.removeMoney({
        MessageType: "WITHDRAW_REQ",
        clientIp: this.state.player.client_ip,
        uid: this.state.player.uid,
        amount: this.state.amount,
    });

    const detailStr = "User:" + this.state.player.nickname + " Amount:" + this.state.amount 
    this.toast.show({severity:'info', summary: 'Withdraw Request Sent', detail: detailStr, life: 3000});

    this.setState({
      player: null,
      amount: 0,
      displayDebitDialog: false,
    });

  };

  onPlayerSelect = (e) => {
    this.setState({
      player: Object.assign({}, e.data),
    });
  };

  renderCreditFooter = () => {
    return (
      <div>
        <Button
          label="Add Money"
          icon="pi pi-check"
          className="p-button-success"
          onClick={this.onSubmitDeposit}
        />
        <Button
          label="Cancel"
          icon="pi pi-times"
          className="p-button-secondary"
          onClick={() =>
            this.setState({ player: null, displayCreditDialog: false })
          }
        />
      </div>
    );
  };

  renderDebitFooter = () => {
    return (
      <div>
        <Button
          label="Withdraw Money"
          icon="pi pi-check"
          className="p-button-warning"
          onClick={this.onSubmitWithdraw}
        />
        <Button
          label="Cancel"
          icon="pi pi-times"
          onClick={() =>
            this.setState({ player: null, displayDebitDialog: false })
          }
          className="p-button-secondary"
        />
      </div>
    );
  };

  balanceBodyTemplate = (rowData) => {
    let { balance } = rowData;

    return (
      <div>
        <span>
          <InputNumber
            value={balance}
            mode="currency"
            currency="INR"
            locale="en-IN"
            readOnly
            disabled
            size={12}
            maxFractionDigits={2}
          />
        </span>
        <Button
          type="button"
          disabled={rowData == null}
          icon="pi pi-plus"
          className="p-button-success"
          tooltip="Add Money"
          onClick={(e) => {
            this.setState({ player: rowData, displayCreditDialog: true });
          }}
          style={{ marginLeft: ".5em", padding: "2px", marginBottom: "8px" }}
        />

        <Dialog
          header={<AddMoneyDialogHeader>{`Add Money- Player ${this.state.player? this.state.player.uid : "" }`}</AddMoneyDialogHeader>}
          modal={false}
          closable={false}
          visible={this.state.displayCreditDialog}
          style={{ width: "80%", height: "90%", scale: `.9` }}
          onHide={() => this.setState({ displayCreditDialog: false })}
          footer={this.renderCreditFooter()}
        >
          {this.state.player && (
            <div className="p-grid  user-balance-center" >
              <div className="col-12  md:col-12 lg:col-12 user-data" >
                {/* <div className="user-subtitle"> Player Name</div>
                <div className="user-title"> {this.state.player.nickname}</div> */}
                <div className="user-subtitle" style={{fontSize: '20px'}}> Current Wallet Amount</div>
                <div className="user-title">
                  {this.state.currencyType}
                  {this.state.player.balance}
                </div>

                <HStack>
                  <InputNumber
                    className="user-amount"
                    value={this.state.amount}
                    onChange={(e) => this.setState({ amount: e.value })}
                    mode="decimal"
                    prefix={this.state.currencyType}
                    showButtons
                    buttonLayout="horizontal"
                    decrementButtonClassName="p-button-danger"
                    incrementButtonClassName="p-button-success"
                    incrementButtonIcon="pi pi-plus"
                    decrementButtonIcon="pi pi-minus"
                    min={0}
                    step={1}
                  />

                  <div className="user-buttons">
                    <Button
                      icon="pi pi-trash"
                      label="Clear"
                      className="p-button-danger"
                      onClick={() => this.setState({ amount: 0 })}
                    />
                  </div>
                </HStack>
                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "10"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 10 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "50"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 50 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "100"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 100 })
                    }
                  />
                </div>

                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "500"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 500 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "1000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 1000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "5000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 5000 })
                    }
                  />
                </div>
                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "10000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 10000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "50000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 50000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "100000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 100000 })
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </Dialog>

        <Button
          type="button"
          disabled={rowData == null}
          icon="pi pi-minus"
          className="p-button-danger"
          tooltip="Withdraw Money"
          onClick={(e) => {
            this.setState({ player: rowData, displayDebitDialog: true });
          }}
          style={{ marginLeft: ".5em", padding: "2px", marginBottom: "8px" }}
        />

        <Dialog
          header={<WithdrawMoneyDialogHeader>{`Withdraw Money- Player ${this.state.player? this.state.player.uid : "" }`}</WithdrawMoneyDialogHeader>}
          modal={false}
          closable={false}
          visible={this.state.displayDebitDialog}
          style={{width: "80%", scale: `.9` }}
          onHide={() => this.setState({ displayDebitDialog: false })}
          footer={this.renderDebitFooter()}
        >
          {this.state.player && (
            <div className="p-grid  user-balance-center">
              <div className="col-12  md:col-12 lg:col-12 user-data">
                {/* <div className="user-subtitle"> Player Name</div>
                <div className="user-title"> {this.state.player.nickname}</div> */}
                <div className="user-subtitle" style={{fontSize: '20px'}}> Current Wallet Amount</div>
                <div className="user-title">
                  {this.state.currencyType}
                  {this.state.player.balance}
                </div>

                <HStack>
                  <InputNumber
                    className="user-amount"
                    value={this.state.amount}
                    onChange={(e) => this.setState({ amount: e.value })}
                    mode="decimal"
                    prefix={this.state.currencyType}
                    showButtons
                    buttonLayout="horizontal"
                    decrementButtonClassName="p-button-danger"
                    incrementButtonClassName="p-button-success"
                    incrementButtonIcon="pi pi-plus"
                    decrementButtonIcon="pi pi-minus"
                    min={0}
                    step={1}
                  />

                  <div className="user-buttons">
                    <Button
                      icon="pi pi-trash"
                      label="Clear"
                      className="p-button-danger"
                      onClick={() => this.setState({ amount: 0 })}
                    />
                  </div>
                </HStack>
                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "10"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 10 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "50"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 50 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "100"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 100 })
                    }
                  />
                </div>

                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "500"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 500 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "1000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 1000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "5000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 5000 })
                    }
                  />
                </div>
                <div className="user-buttons">
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "10000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 10000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "50000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 50000 })
                    }
                  />
                  <Button
                    icon="pi pi-plus"
                    label={this.state.currencyType + "100000"}
                    className="p-button-secondary"
                    onClick={() =>
                      this.setState({ amount: this.state.amount + 100000 })
                    }
                  />
                </div>
              </div>
            </div>
          )}
        </Dialog>
      </div>
    );
  };

  playerNameBodyTemplate = (rowData) => {
    var fallback = window.location.origin + "/assets/images/" + "user" + ".png";

    return (
      <React.Fragment>
        <img
          alt={rowData.nickname}
          src={fallback}
          width="32"
          style={{ verticalAlign: "middle" }}
        />
        <span style={{ verticalAlign: "middle", marginLeft: ".5em" }}>
          {rowData.nickname}
        </span>
      </React.Fragment>
    );
  };

  statusBodyTemplate = (rowData) => {
    return (
      <span className={cx({[Online]: rowData.status.toUpperCase() == "ONLINE", [Offline]: rowData.status.toUpperCase() == "OFFLINE"} )}>
        {rowData.status.toUpperCase()}
      </span>
    );
  };

  usageBodyTemplate = (rowData) => {
    return (
    <span className={classNames("player", "usage-" + rowData.usage)}>
        {rowData.usage}
    </span>
    );
  };

  render() {
    return (
      <div className="p-grid">
        <Toast ref={(el) => this.toast = el} />
        <div className="col-12 md:col-12 lg:col-12">      
            <DataTable
              ref={(el) => (this.players_dt = el)}
              value={this.props.players}
              className="p-players-basic-datatable"
              onRowSelect={this.onPlayerSelect}
              dataKey="client_ip"
              // paginator={true}
              responsiveLayout="false"
              rows={8}
              emptyMessage="No Players Found..."
              currentPageReportTemplate="Showing {first} to {last} of {totalRecords} entries"
              paginatorTemplate="CurrentPageReport  FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
              rowsPerPageOptions={[6, 8, 12]}
            >
              <Column
                field="uid"
                header="PLAYER"
                style={{ width: "15%", padding: '0', fontSize: '18px', fontWeight: '700',  paddingLeft: '10px' }}
                filter={true}
              />
              <Column
                field="client_ip"
                header="IP ADDRESS"
                style={{ width: "25%", padding: '0', fontSize: '18px', fontWeight: '700' }}
              />
              <Column
                field="status"
                header="STATUS"
                style={{ width: "10%", padding: '0', fontSize: '18px', fontWeight: '700' }}
                body={this.statusBodyTemplate}
              />
              <Column
                field="balance"
                header="BALANCE"
                style={{ width: "35%", padding: '0', fontSize: '18px', fontWeight: '700' }}
                body={this.balanceBodyTemplate}
              />
            </DataTable>
        </div>
      </div>
    );
  }
}

const mapStateToProps = applySpec({
  players: playersSelector,
});
const mapDispatchToProps = {
  addMoney: playersBalanceAdd,
  removeMoney: playersBalanceRemove,
};

export default connect(mapStateToProps, mapDispatchToProps)(BankingAccountTab);
