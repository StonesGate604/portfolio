// Self-Portrait in Dots. Zekai Wang, Introduction to Computational Media, NYU ITP.
// The original reads these 21 x 21 colours from a photo; here they are stored, so the photo itself is not needed.
const COLOURS = 'mllPYeljlNLJLHGIFELIIaabYWYgegPMSXWUaZXWVUJHHIGHdbcKHKGEGHFHGFHedbOYgjlnQMKMKHKHGJHIHFHQQUMXYNVXeddedbHGEIGGHGGMLLIHIIFIGEHHFHdaZecZhdbfdYOKIJIGGFFIGJXWabadkikgfegfeIGEJHHHFFIGGJHIIGIGEGHFHjgfhfdgcYjfcROLMLKIHHLKMGEHPOMbaYmjhZYVOMHKIIHFFIGHJHIHFHGFHGGIrollgdkgcmjfVROFDDGEFGEFGEGFDDHEDFDDGEFTSUWUTHFFIHHGEEHGGIGIHHIrplurpoliebZFDDFDEGEFFEEEEDKFEbRQkbXqgeGEEYYWHEEHGGFDDmfYqjcJHI0yw100roqGDDGEFGEFGEEGEFHEEXRMmebkaUeUPNGFHEEIEEUQOkdXpibumfsmfyxuzxuGEEFDFGEEKIHKGDrifyrlzrlwoiribvnhqidkcVgYSiaUjcVldVmdWldV0ywMLJGEFIGIIFEbUQumhzrm3wr4xr1totlftkdvmfpfYogZfXQgYRjcVldWibT0ywHEDGEGLKLQMKZTQqjglaV3wr60x3wsxqlyqksidwohvnhskdZRKibUibThbTsspGEFHFIOMLnhdgbXpkhbSPqeY5yu3vr4xtyqlgUQ1uowoixqkfYTXQJibUhaTHEEGEFJIJTROwrozvtaSQncWrga4yu1tpiVQ0tpobaxpjzsmzsldXQUOIZTMYRLGEFGEGNMOVTVMJJfZWYSOneY4ws4yt3wqiZWzsogSQiXRricxpjdXSTNJUOJWRMGFHGFGNMOTQOkeaumiiZWyrn71x6zv3vsZPJjZWaNKjYSlbVqibcVQRQNROMMLLFEFHFHMMONNMQKIicXskglbWjZStkfphbRHEcUQhZTcUNjbVdXQXSNkgZOQRQPRJKJFEGIHJKKMQLLQLIhbYZTOkcYlbX0sn1vqvniohcdWPcWQWQOklocefhlodil456FFGHGIOQRKKKJGGJEDLHErigfWTtle1uppidaTOaUPsstuv0ZdhgkpOTXNSV456TUUEEGLLNLLNHFHIGEMJIUQOYTPibXkfbbWSGEDqstwy1hjoknrVZcPUYKOT456455WWYEEGFEGGFHGEGGEHGEGGEFGEDEEFHGHjkmortknqbfhehlUYbNSXTXcuwyy02y02345KKJFEGEDFGEGGEEGEEFEGGGH245ortnqtjnpqsvYcfRWaPUZIMQZadegjjmpoqutvxvy0xxzxyzz01wyzxz1wy0vy0psulorkprmpsVYdZeiIMRkor';
const DIGITS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const size = 1080, unitDiameter = 50, N = 21;

function setup() {
  createCanvas(size, size);
  frameRate(15);
  noStroke();
}

function draw() {
  background(0);
  for (let x = 1; x <= N; x++) {
    for (let y = 1; y <= N; y++) {
      const i = ((x - 1) * N + y - 1) * 3;
      fill(...[0, 1, 2].map(k => DIGITS.indexOf(COLOURS[i + k]) * 4 + 2));
      const d = unitDiameter + random(-20, 30);
      ellipse(x * unitDiameter, y * unitDiameter, d, d);
    }
  }
}
