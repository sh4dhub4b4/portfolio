(module
  ;; echo: prints its own argv, one per line.
  ;; exercises args_sizes_get/args_get (not just fd_write).
  (import "wasi_snapshot_preview1" "args_sizes_get" (func $sg (param i32 i32) (result i32)))
  (import "wasi_snapshot_preview1" "args_get" (func $ag (param i32 i32) (result i32)))
  (import "wasi_snapshot_preview1" "fd_write" (func $fw (param i32 i32 i32 i32) (result i32)))
  (memory (export "memory") 1)
  (data (i32.const 0x420) "\0a")
  (func $strlen (param $p i32) (result i32)
    (local $n i32)
    (block $done
      (loop $l
        (br_if $done (i32.eqz (i32.load8_u (i32.add (local.get $p) (local.get $n)))))
        (local.set $n (i32.add (local.get $n) (i32.const 1)))
        (br $l)
      )
    )
    (local.get $n)
  )
  (func (export "_start")
    (local $i i32)(local $argc i32)(local $p i32)(local $len i32)
    (call $sg (i32.const 0) (i32.const 4))
    drop
    (local.set $argc (i32.load (i32.const 0)))
    (call $ag (i32.const 0x100) (i32.const 0x2000))
    drop
    (block $exit
      (loop $l
        (br_if $exit (i32.ge_u (local.get $i) (local.get $argc)))
        (local.set $p (i32.load (i32.add (i32.const 0x100) (i32.mul (local.get $i) (i32.const 4)))))
        (local.set $len (call $strlen (local.get $p)))
        (i32.store (i32.const 0x400) (local.get $p))
        (i32.store (i32.const 0x404) (local.get $len))
        (i32.store (i32.const 0x408) (i32.const 0x420))
        (i32.store (i32.const 0x40c) (i32.const 1))
        (call $fw (i32.const 1) (i32.const 0x400) (i32.const 2) (i32.const 0x410))
        drop
        (local.set $i (i32.add (local.get $i) (i32.const 1)))
        (br $l)
      )
    )
  )
)