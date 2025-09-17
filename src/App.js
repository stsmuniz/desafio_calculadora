import Input from "./components/Input";
import Button from "./components/Button";
import { Container, Content, Row, Column } from "./styles";
import { useState } from "react";

function App() {

  const [currentNumber, setCurrentNumber] = useState(0);
  const [firstNumber, setFirstNumber] = useState(0);
  const [operation, setOperation] = useState('');

  const handleAddNumber = (number) => {
    setCurrentNumber(prev => {
      const previous = prev === 0 ? '' : prev;
      return `${previous}${number}`
    })
  }

  const handleSumNumbers = () => {
    if (firstNumber === 0) {
      setFirstNumber(currentNumber);
      setCurrentNumber(0)
      setOperation('+');
    } else {
      const sum = Number(firstNumber) + Number(currentNumber);
      setCurrentNumber(sum);
      setFirstNumber(0);
      setOperation('');
    }
  }

  const handleSubtractionNumbers = () => {
    if (firstNumber === 0) {
      setFirstNumber(currentNumber);
      setCurrentNumber(0)
      setOperation('-');
    } else {
      const sum = Number(firstNumber) - Number(currentNumber);
      setCurrentNumber(sum);
      setFirstNumber(0);
      setOperation('');
    }
  }

  const handleMultiplicationNumbers = () => {
    if (firstNumber === 0) {
      setFirstNumber(currentNumber);
      setCurrentNumber(0)
      setOperation('*');
    } else {
      const sum = Number(firstNumber) * Number(currentNumber);
      setCurrentNumber(sum);
      setFirstNumber(0);
      setOperation('');
    }
  }


  const handleDivisionNumbers = () => {
    if (firstNumber === 0) {
      setFirstNumber(currentNumber);
      setCurrentNumber(0)
      setOperation('/');
    } else {
      const sum = Number(firstNumber) / Number(currentNumber);
      setCurrentNumber(sum);
      setFirstNumber(0);
      setOperation('');
    }
  }
  
  const handleEquals = () => {
    console.log(firstNumber, currentNumber, operation);
    if (firstNumber !== '0' && operation !== '' && currentNumber !== '0') {
      setFirstNumber(currentNumber);
      switch(operation) {
        case '+':
          handleSumNumbers()
          break;
        case '-':
          handleSubtractionNumbers()
          break;
        case '*':
          handleMultiplicationNumbers()
          break;
        case '/':
          console.log('division');
          handleDivisionNumbers();
          break;
        default:
          break;
      }
    }
  }

  return (
    <Container>
      <Content>
        <Input value={currentNumber} />
        <Column>
          <Row style={{width: '100%'}}>
            <Button label="7" onClick={() => handleAddNumber('7')}/>
            <Button label="8" onClick={() => handleAddNumber('8')}/>
            <Button label="9" onClick={() => handleAddNumber('9')}/>
            <Button label="/" onClick={handleDivisionNumbers}/>
          </Row>
          <Row style={{width: '100%'}}>
            <Button label="4" onClick={() => handleAddNumber('4')}/>
            <Button label="5" onClick={() => handleAddNumber('5')}/>
            <Button label="6" onClick={() => handleAddNumber('6')}/>
            <Button label="*" onClick={handleMultiplicationNumbers}/>
          </Row>
          <Row style={{width: '100%'}}>
            <Button label="1" onClick={() => handleAddNumber('1')}/>
            <Button label="2" onClick={() => handleAddNumber('2')}/>
            <Button label="3" onClick={() => handleAddNumber('3')}/>
            <Button label="-" onClick={handleSubtractionNumbers}/>
          </Row>
          <Row style={{width: '100%'}}>
            <Button label="0" onClick={() => handleAddNumber('0')}/>
            <Button label="C" onClick={() => setCurrentNumber(0)}/>
            <Button label="=" onClick={handleEquals}/>
            <Button label="+" onClick={handleSumNumbers}/>
          </Row>
        </Column>
      </Content>
    </Container>
  );
}

export default App;
