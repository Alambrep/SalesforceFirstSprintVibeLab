import { LightningElement, wire } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';

const COLUMNS = [
    { label: 'Name', fieldName: 'Name', type: 'text' },
    { label: 'Industry', fieldName: 'Industry', type: 'text' },
    { label: 'Phone', fieldName: 'Phone', type: 'phone' }
];

export default class AccountExplorer extends LightningElement {
    columns = COLUMNS;
    accounts; // Lo dejamos undefined inicialmente para activar el estado de carga
    error;
    searchTerm = '';

    @wire(getAccounts, { searchTerm: '$searchTerm' })
    wiredAccounts({ data, error }) {
        if (data) {
            this.accounts = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.accounts = [];
        }
    }

    get hasAccounts() {
        return this.accounts && this.accounts.length > 0;
    }

    handleSearch(event) {
        this.searchTerm = event.target.value;
    }
}