
export const getInputFieldProps = ({name, stateValues, errors}) => {
    const inputProps={
        value: stateValues?.[name]
    };

    if(errors?.[name]){
        inputProps.error= errors?.[name];
        inputProps.helperText= errors?.[name];

    }
    return  inputProps;
  };
  