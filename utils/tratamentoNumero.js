function tratarTelefone (telefone){
    if (telefone.startsWith("55") && telefone.length > 11){
        return telefone.replace(/\D/g, '');
    } else {
        const telefoneCom55 = '55' + telefone.replace(/\D/g, '');
        return telefoneCom55;
    }
    
}

export default tratarTelefone;

