(module
  ;; minimal WASI preview1 usage — stdout write, then exit 0
  (import "wasi_snapshot_preview1" "fd_write" (func $fd_write (param i32 i32 i32 i32) (result i32)))
  (import "wasi_snapshot_preview1" "proc_exit" (func $proc_exit (param i32)))
  (memory (export "memory") 1)
  ;; iovec[0] = { buf = 8, len = 43 }  → data at 8
  (data (i32.const 0) "\08\00\00\00\2b\00\00\00")
  (data (i32.const 8) "Hello from WASI!\nI am a real wasm program.\n")
  (func (export "_start")
    i32.const 1        ;; fd = stdout
    i32.const 0        ;; iovs
    i32.const 1        ;; iovs_len
    i32.const 24       ;; nwritten
    call $fd_write
    drop
    i32.const 0
    call $proc_exit)
)