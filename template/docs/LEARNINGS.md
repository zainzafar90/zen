# Learnings

Update when: something failed and no test, lint rule or type can catch it next time.

## Where a failure goes

1. Can a **type** make it impossible? Do that.
2. Else a **lint rule**, with the fix in its message.
3. Else a **test** that fails without the fix.
4. Else one line below.

| What happened | Do this | Added |
|---|---|---|
