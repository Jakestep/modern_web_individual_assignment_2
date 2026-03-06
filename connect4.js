/**
 * Connect-Four game state container.
 * 
 * Board encoding:
 * 0 = empty cell
 * 1 = red player piece
 * 2 = yellow player piece
 * 
 * Board layout:
 * - 6 rows × 7 columns (standard Connect-Four)
 * - Row 0 is the top of the board
 * - Row 5 is the bottom (where pieces settle)
 * 
 * Access pattern:
 * game.board[row][col]
 */

const game = {
  board: [
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0],
  ],
  turn: 1,
  changeTurn() {
    this.turn = this.turn == 1 ? 2 : 1;
    document.getElementById('player-turn').innerText = `Player's Turn: ${this.getPlayerColor()}`
    document.getElementById('animated-tile').classList.toggle('yellow')
  },
  checkBoard(row, column) {
    console.log(this.board);
    let up = down = left = right = ul = ur = dl = dr = 0;
    let testRow, testCol;
    let checkSafe = (row, col) => {
      return testRow >= 0 && testRow < this.board.length && testCol >= 0 && testCol < this.board[0].length
    }
    let reset = () => {
      testRow = row;
      testCol = column;
    }
    
    console.log(up, down, left, right, ul, ur, dl, dr);

    // test up
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow--][testCol] == this.board[row][column]) {
      up++;
    }
    
    // test down
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow++][testCol] == this.board[row][column]) {
      down++;
    }

    // test left
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow][testCol--] == this.board[row][column]) {
      left++;
    }
    
    // test right
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow][testCol++] == this.board[row][column]) {
      right++;
    }

    // test ul
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow--][testCol--] == this.board[row][column]) {
      ul++;
    }

    // test ur
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow--][testCol++] == this.board[row][column]) {
      ur++;
    }

    // test dl
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow++][testCol--] == this.board[row][column]) {
      dl++;
    }

    // test dr
    reset();
    while (checkSafe(testRow, testCol) && this.board[testRow++][testCol++] == this.board[row][column]) {
      dr++;
    }

    let max;
    let scores = [
      up + down - 1,
      left + right - 1,
      ul + dr - 1,
      up + dl - 1
    ].sort();

    max = scores[scores.length - 1]

    if (max >= 4) {
      return true;
    }
    return false;
  },
  reset() {
    this.board = [
      [0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0],
      [0,0,0,0,0,0,0],
    ]
    this.turn = 1;
    document.getElementById('winners-box').classList.add('hidden')
  },
  loadBoard() {
    let boardContent = "<div class='full-board'><div id='animated-tile' class='yellow'></div>"
    
    // overlay layer
    boardContent += "<div class='button-overlay'>";
    for (let c = 0; c < 7; c++) {
      boardContent += `<button class="column-button" data-col="${c}" onclick="placeTile(${c})"></button>`;
    }
    boardContent += "</div>";
    for (let i = 0; i < game.board.length; i++) {
      boardContent += "<div class='row'>"
      for (let j = 0; j < game.board[0].length; j++) {
        switch (game.board[i][j]) {
          case 0: {
            boardContent += "<div class='empty-piece square'></div>";
            break;
          }
          case 1: {
            boardContent += "<div class='red-piece square'></div>";
            break;
          }
          case 2: {
            boardContent += "<div class='yellow-piece square'></div>";
            break;
          }
          default: {
            console.error("Did not match a case");
            break;
          }
        }
      }
      boardContent += "</div>"
    }
    boardContent += '</div>';
    document.getElementById('board-div').innerHTML = boardContent;
    return boardContent
  },
  getPlayerName() {
    return this.turn == 1 ? 'red' : 'yellow'
  },
  getPlayerColor() {
    return this.turn == 1 ? '🔴' : '🟡'
  },
  placeTile(column) {
    console.log(`placing ${this.turn == 1 ? 'red' : 'yellow'} tile in column ${column}`);
    let row = 0;
    let placed = false;
    if (this.board[0][column] != 0) {
      alert("This column is full. Please pick a different one.")
      return;
    }
    while (placed == false && row < 6) {
      if (row != 5 && this.board[row + 1][column] == 0) {
        row++;
        continue;
      }
      this.board[row][column] = this.turn;
      console.log(this.board[row][column])
      break;
    }

    if (this.checkBoard(row, column)) {
      let box = document.getElementById('winners-box');
      box.innerHTML = `
        <div class='winner winner-${this.getPlayerName()}'>
          <h1 class='winner-text'>
            Player ${this.getPlayerName()} wins!
          </h1>
          <button class='play-again' onclick='start();'>Play Again</button>
        </div>
      `
      box.classList.remove('hidden')
    }
    
    this.changeTurn();
    this.loadBoard();
  }
}

const placeTile = (column) => {
  let backupX = document.getElementById('animated-tile').style.left;
  game.placeTile(column);
  document.getElementById('animated-tile').style.left = backupX;
  document.getElementById('animated-tile').style.backgroundColor = game.getPlayerName();
}

const start = () => {
  game.reset();
  game.loadBoard();
  document.getElementById('player-turn').innerText = "Player's Turn: 🔴";
  
  document.addEventListener('mousemove', (e) => {
    let mouseX = e.clientX;
    document.getElementById('animated-tile').style.left = `${mouseX}px`;
    document.getElementById('animated-tile').style.backgroundColor = game.getPlayerName();
  })
}

window.addEventListener('load', () => {
  console.log("The window has loaded.. initializing.")
  start();  
})
