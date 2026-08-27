public with sharing class AccountController {
    
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccounts(String searchTerm) {
        
        // Si no hay término de búsqueda, devolvemos todo normal
        if (String.isBlank(searchTerm)) {
            return [SELECT Id, Name, Industry, Phone FROM Account ORDER BY Name LIMIT 50];
        }
        
        // Si hay un término de búsqueda, usamos LIKE en SOQL
        String searchPattern = '%' + searchTerm + '%';
        
        return [
            SELECT Id, Name, Industry, Phone 
            FROM Account 
            WHERE Name LIKE :searchPattern 
            ORDER BY Name 
            LIMIT 50
        ];
    }
}