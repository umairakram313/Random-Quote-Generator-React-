import React from 'react';
import "./App.css";

class MyComponent extends React.Component 
{
  constructor(props) 
  {
    super(props); // Initialize state
    this.state = { // Define quotes and writers arrays
      quotes: [
        'All our dreams can come true, if we have the courage to pursue them.',
        'The secret of getting ahead is getting started.',
        'Success is not final; failure is not fatal: It is the courage to continue that counts.',
        'It is better to fail in originality than to succeed in imitation.',
        'The road to success and the road to failure are almost exactly the same.',
        'Be yourself; everyone else is already taken.',
        'The only thing we have to fear is fear itself.',
        'Believe you can and you\'re halfway there.',
        'It is never too late to be what you might have been.',
        'Not all those who wander are lost.'
      ],
      writers: [
        'Walt Disney', 'Mark Twain', 'Winston S. Churchill', 'Herman Melville', 'Colin R. Davis', 'Oscar Wilde'
        , 'Franklin D. Roosevelt', 'Theodore Roosevelt', 'George Eliot', 'J.R.R. Tolkien'
      ],
      randomQuote: '', 
      randomWriter: '' 
    };
    this.handleClick = this.handleClick.bind(this); // Bind handleClick method
  }
  componentDidMount()
  {
     this.setState({ randomQuote: this.state.quotes[0]});
     this.setState({ randomWriter: this.state.writers[0]});
     
  }
  handleClick()
  {
    let randomNumber= Math.round(Math.random()*9);
    this.setState({ randomQuote: this.state.quotes[randomNumber]});
    this.setState({ randomWriter: this.state.writers[randomNumber]});
  }
 
  
  
  render() {
    return (
      
      <div id="quote-box" style={{margin: 'auto', width: '50%'}}>
        <div id="text" style={{color:'white'}}>
           <i className="fas fa-quote-left"></i> {this.state.randomQuote} 
        </div>
        <div id="author" style={{margin: 'auto', width: '50%', paddingTop:'10px', color:'white'}}>
          <p>- {this.state.randomWriter}</p>
        </div>
        <div className="container row">
          <a id="tweet-quote" href="twitter.com/intent/tweet" target="_blank" className="col-6">
            <i className="fab fa-twitter"></i>
          </a>
          <button id="new-quote" onClick={this.handleClick}>New Quote</button>
        </div>
      </div>
        
    );
  }
}
export default MyComponent;
