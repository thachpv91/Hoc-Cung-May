// Trích chữ từ mọi PDF trong một thư mục (chỉ chạy trên macOS). Trang quét ảnh thì nhận dạng chữ tiếng Việt.
//   swift tools/trich_chu.swift <thư mục PDF> <thư mục ghi .txt>
// Tài liệu gốc có bản quyền: đừng commit file .txt trích ra.
import AppKit
import Foundation
import PDFKit
import Vision

let src = CommandLine.arguments[1], out = CommandLine.arguments[2]
for case let p as String in FileManager.default.enumerator(atPath: src)! where p.lowercased().hasSuffix(".pdf") {
  let ten = (p as NSString).lastPathComponent
  guard let d = PDFDocument(url: URL(fileURLWithPath: src + "/" + p)) else { print("Không mở được", ten); continue }
  var s = ""
  for i in 0..<d.pageCount {
    autoreleasepool {
      let trang = d.page(at: i)!
      var chu = trang.string ?? ""
      if chu.count < 60 {
        let b = trang.bounds(for: .mediaBox), k = 1500 / max(b.width, b.height)
        let anh = trang.thumbnail(of: NSSize(width: b.width * k, height: b.height * k), for: .mediaBox)
        if let cg = anh.cgImage(forProposedRect: nil, context: nil, hints: nil) {
          let r = VNRecognizeTextRequest()
          r.recognitionLevel = .accurate
          r.recognitionLanguages = ["vi-VT"]
          try? VNImageRequestHandler(cgImage: cg).perform([r])
          chu = (r.results ?? []).compactMap { $0.topCandidates(1).first?.string }.joined(separator: "\n")
        }
      }
      s += "\n#### trang \(i + 1)\n" + chu
    }
  }
  try! s.write(toFile: out + "/" + ten + ".txt", atomically: true, encoding: .utf8)
  print(d.pageCount, "trang,", s.count, "kí tự:", ten)
}
