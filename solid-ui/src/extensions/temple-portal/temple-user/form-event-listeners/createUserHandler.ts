const createUserHandler = async (event: any) => {
    const { modifiedField, modifiedFieldValue } = event;
    let newFormData: any = {};
    //set username as email
    if (modifiedField === 'email') {
        newFormData['username'] = modifiedFieldValue;
    }
    return {
        layoutChanged: false,
        dataChanged: true,
        newFormData: newFormData,
    }
}

export default createUserHandler;
