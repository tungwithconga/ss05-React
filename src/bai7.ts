class Book {
  private id: number
  private title: string
  private author: string

  constructor(id: number, title: string, author: string) {
    this.id = id
    this.title = title
    this.author = author
  }

  public getId(): number {
    return this.id
  }

  public getTitle(): string {
    return this.title
  }

  public getAuthor(): string {
    return this.author
  }

  public setTitle(title: string): void {
    this.title = title
  }

  public setAuthor(author: string): void {
    this.author = author
  }
}

class Library {
  private books: Book[] = []

  public addBook(book: Book): void {
    this.books.push(book)
  }

  public viewBooks(): void {
    if (this.books.length === 0) {
      console.log("Thư viện chưa có sách")
      return
    }
    console.log("Danh sách sách trong thư viện:")
    for (const b of this.books) {
      console.log(`ID: ${b.getId()} - ${b.getTitle()} (Tác giả: ${b.getAuthor()})`)
    }
  }

  public updateBookById(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find(b => b.getId() === id)
    if (book) {
      book.setTitle(newTitle)
      book.setAuthor(newAuthor)
      console.log(`Đã cập nhật sách có ID ${id}`)
    } else {
      console.log(`Không tìm thấy sách có ID ${id}`)
    }
  }
}

const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài")
const book2 = new Book(2, "Lão Hạc", "Nam Cao")
const book3 = new Book(3, "Tắt Đèn", "Ngô Tất Tố")
const book4 = new Book(4, "Chí Phèo", "Nam Cao")
const book5 = new Book(5, "Nhật Ký Trong Tù", "Hồ Chí Minh")

const library = new Library()
library.addBook(book1)
library.addBook(book2)
library.addBook(book3)
library.addBook(book4)
library.addBook(book5)

console.log("Trước khi sửa:")
library.viewBooks()

library.updateBookById(3, "Tắt Đèn (Bản Mới)", "Ngô Tất Tố")

console.log("Sau khi sửa:")
library.viewBooks()
