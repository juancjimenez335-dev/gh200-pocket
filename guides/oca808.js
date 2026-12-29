/* 1Z0-808 Java SE 8 Programmer I content. Loaded by index.html.
   Topics from the official Oracle MyLearn exam page (checked 22 Dec 2026).
   Every item links to the Java Language Specification (SE 8) or the Java SE 8 API. */
(function(){
const JLS='https://docs.oracle.com/javase/specs/jls/se8/html/';
const API='https://docs.oracle.com/javase/8/docs/api/';
const j=(p)=>[JLS+p,'JLS 8'],a=(p)=>[API+p,'Java SE 8 API'];
const U={
exam:['https://mylearn.oracle.com/ou/exam/-/105037/110679/170387','Oracle MyLearn'],
intro:j('jls-1.html'),inh:j('jls-8.html#jls-8.4.8'),
main:j('jls-12.html#jls-12.1.4'),scope:j('jls-6.html#jls-6.3'),cu:j('jls-7.html#jls-7.3'),imp:j('jls-7.html#jls-7.5'),top:j('jls-7.html#jls-7.6'),
lit:j('jls-3.html#jls-3.10'),prim:j('jls-4.html#jls-4.2'),initv:j('jls-4.html#jls-4.12.5'),da:j('jls-16.html'),conv:j('jls-5.html#jls-5.2'),
comp:j('jls-15.html#jls-15.26.2'),gc:a('java/lang/System.html#gc--'),integer:a('java/lang/Integer.html'),eval:j('jls-15.html#jls-15.7'),
cat:j('jls-15.html#jls-15.18.1'),konst:j('jls-15.html#jls-15.28'),eq:j('jls-15.html#jls-15.21'),andand:j('jls-15.html#jls-15.23'),
bitlog:j('jls-15.html#jls-15.22.2'),tern:j('jls-15.html#jls-15.25'),incr:j('jls-15.html#jls-15.14.2'),mul:j('jls-15.html#jls-15.17'),
ifst:j('jls-14.html#jls-14.9'),sw:j('jls-14.html#jls-14.11'),arr:j('jls-10.html'),arrnew:j('jls-15.html#jls-15.10.1'),arracc:j('jls-15.html#jls-15.10.4'),
whl:j('jls-14.html#jls-14.12'),dowhl:j('jls-14.html#jls-14.13'),forst:j('jls-14.html#jls-14.14'),brk:j('jls-14.html#jls-14.15'),cont:j('jls-14.html#jls-14.16'),
unr:j('jls-14.html#jls-14.21'),ovl:j('jls-15.html#jls-15.12.2'),call:j('jls-15.html#jls-15.12.4'),stat:j('jls-8.html#jls-8.4.3.2'),
ctor:j('jls-8.html#jls-8.8'),defctor:j('jls-8.html#jls-8.8.9'),ector:j('jls-8.html#jls-8.8.7.1'),newinst:j('jls-12.html#jls-12.5'),clinit:j('jls-12.html#jls-12.4.2'),
access:j('jls-6.html#jls-6.6'),vararg:j('jls-8.html#jls-8.4.1'),ovr:j('jls-8.html#jls-8.4.8'),hide:j('jls-8.html#jls-8.4.8.2'),ovrreq:j('jls-8.html#jls-8.4.8.3'),
field:j('jls-15.html#jls-15.11.1'),cast:j('jls-5.html#jls-5.5'),inst:j('jls-15.html#jls-15.20.2'),abs:j('jls-8.html#jls-8.1.1.1'),absm:j('jls-8.html#jls-8.4.3.1'),
iface:j('jls-9.html#jls-9.4'),ifield:j('jls-9.html#jls-9.3'),superc:j('jls-8.html#jls-8.1.4'),exc:j('jls-11.html#jls-11.1.1'),tryst:j('jls-14.html#jls-14.20'),
fin:j('jls-14.html#jls-14.20.2'),throwsc:j('jls-11.html#jls-11.2'),lambda:j('jls-15.html#jls-15.27'),effin:j('jls-4.html#jls-4.12.4'),
str:a('java/lang/String.html'),sb:a('java/lang/StringBuilder.html'),ld:a('java/time/LocalDate.html'),lt:a('java/time/LocalTime.html'),ldt:a('java/time/LocalDateTime.html'),
per:a('java/time/Period.html'),dtf:a('java/time/format/DateTimeFormatter.html'),al:a('java/util/ArrayList.html'),arrays:a('java/util/Arrays.html#asList-T...-'),
pred:a('java/util/function/Predicate.html'),rmif:a('java/util/Collection.html#removeIf-java.util.function.Predicate-'),obj:a('java/lang/Object.html#equals-java.lang.Object-'),
cme:a('java/util/ConcurrentModificationException.html'),npe:a('java/lang/NullPointerException.html'),nfe:a('java/lang/NumberFormatException.html'),
soe:a('java/lang/StackOverflowError.html'),cce:a('java/lang/ClassCastException.html')
};
const DOM=['Java Basics','Working With Java Data Types','Using Operators and Decision Constructs','Creating and Using Arrays','Using Loop Constructs','Working with Methods and Encapsulation','Working with Inheritance','Handling Exceptions','Working with Selected classes from the Java API'];
const SHORT=['Basics','Data types','Operators & decisions','Arrays','Loops','Methods & encapsulation','Inheritance','Exceptions','Java API'];

const Q=[
/* 0 Java Basics */
{d:0,s:'main',q:'Which TWO method declarations can the JVM use as the entry point of a class?',o:['`public static void main(String[] args)`','`static public void main(String... a)`','`public void main(String[] args)`','`public static int main(String[] args)`','`public static void Main(String[] args)`'],a:[0,1],e:'`main` must be `public`, `static`, return `void` and take one `String[]` parameter; modifier order is free and varargs `String...` is an array parameter too. Without `static`, with `int`, or named `Main`, the class still compiles but cannot be launched.'},
{d:0,s:'scope',q:'What is the result?',c:`public class Test {
    public static void main(String[] args) {
        for (int i = 0; i < 3; i++) {
            int x = i;
        }
        System.out.println(x);
    }
}`,o:['It prints `2`','It prints `3`','Compilation fails','An exception is thrown at runtime'],a:[2],e:'The scope of a local variable is the rest of the block where it is declared. `x` only exists inside the `for` body, so the `println` line does not compile.'},
{d:0,s:'main',q:'The class below is run with `java Hello one two`. What is printed?',c:`public class Hello {
    public static void main(String[] args) {
        System.out.println(args.length + args[1]);
    }
}`,o:['`2two`','`3two`','`2one`','An `ArrayIndexOutOfBoundsException` is thrown'],a:[0],e:'`args` holds only the arguments after the class name: `{"one", "two"}`. `args.length` is `2`, and `int + String` concatenates, giving `2two`.'},
{d:0,s:'imp',q:'A source file uses `Predicate<String>` and its only import is `import java.util.*;`. What happens?',o:['It compiles: the wildcard covers `java.util.function`','Compilation fails: a wildcard import does not include subpackages','It compiles, but a `NoClassDefFoundError` is thrown at runtime','It compiles because `java.util.function` is imported automatically'],a:[1],e:'A type-import-on-demand imports the types of one package only. `java.util.function` is a different package, so `Predicate` is not found. Only `java.lang` is imported automatically.'},
{d:0,s:'imp',q:'Which package is imported automatically into every Java source file?',o:['`java.lang`','`java.util`','`java.io`','`java.lang` and `java.util`'],a:[0],e:'Every compilation unit implicitly imports all public types of `java.lang`, such as `String`, `Math`, `Integer` and `System`.'},
{d:0,s:'top',q:'A file named `Animal.java` contains `public class Animal {}` and `public class Dog {}`. What happens when you compile it?',o:['Both classes compile','Compilation fails: only one top-level class per file may be `public`, and it must match the file name','Only `Animal` compiles','It compiles, but `Dog` is package-private'],a:[1],e:'A public top-level type must be declared in a file named after it, so `Dog` would have to be in `Dog.java`. A file may hold several non-public classes.'},
{d:0,s:'cu',q:'In which order must these elements appear in a source file?',o:['`package`, then `import`, then the class','`import`, then `package`, then the class','The class, then `package`, then `import`','Any order, as long as there is one public class'],a:[0],e:'A compilation unit has an optional package declaration, then import declarations, then type declarations. Comments may appear anywhere.'},
{d:0,s:'exam',q:'Which feature makes compiled Java code platform independent?',o:['The compiler produces bytecode that runs on any JVM','The compiler produces native code for every operating system','Java source files are interpreted line by line','Java has no pointers'],a:[0],e:'`javac` compiles source to bytecode in `.class` files. Any JVM, on any platform, can run that bytecode: "write once, run anywhere".'},
/* 1 Data types */
{d:1,s:'lit',q:'Which TWO declarations compile?',o:['`int i = 1_000_000;`','`float f = 3.14;`','`long l = 3_000_000_000;`','`char c = 65;`','`byte b = 128;`'],a:[0,3],e:'Underscores between digits are allowed. `3.14` is a `double` (use `3.14f`), `3_000_000_000` is an `int` literal that is too large (use `L`), and `128` does not fit in a `byte`. The constant `65` fits in a `char`, so it is narrowed implicitly.'},
{d:1,s:'lit',q:'What is the value of `x`?',c:`int x = 0b101 + 010 + 0x10;`,o:['`29`','`23`','`31`','Compilation fails'],a:[0],e:'`0b101` is binary 5, `010` is octal 8 and `0x10` is hexadecimal 16: 5 + 8 + 16 = 29.'},
{d:1,s:'da',q:'What is the result?',c:`public class T {
    static int a;
    static String s;
    public static void main(String[] args) {
        int b;
        System.out.println(a + " " + s + " " + b);
    }
}`,o:['`0 null 0`','`0 null`, then an exception','Compilation fails','`0  0`'],a:[2],e:'Fields get default values (`0`, `null`), but local variables do not. `b` is not definitely assigned before it is read, so the code does not compile.'},
{d:1,s:'integer',q:'What is printed?',c:`int r = Integer.parseInt("12") + Integer.valueOf("3");
System.out.println(r);`,o:['`15`','`123`','Compilation fails','A `NumberFormatException` is thrown'],a:[0],e:'`parseInt` returns an `int` (12) and `valueOf` returns an `Integer` (3), which is unboxed for the addition: 15.'},
{d:1,s:'comp',q:'Which line fails to compile?',c:`short s = 10;   // line 1
s += 5;         // line 2
s = s * 2;      // line 3
s++;            // line 4`,o:['Line 1','Line 2','Line 3','Line 4'],a:[2],e:'`s * 2` is promoted to `int`, which cannot be assigned to a `short` without a cast. Compound assignment (`+=`) and `++` include an implicit cast. Line 1 works because the constant 10 fits in a `short`.'},
{d:1,s:'prim',q:'What is printed?',c:`char c = 'a';
c++;
System.out.println(c + 1);`,o:['`99`','`c`','`b1`','Compilation fails'],a:[0],e:'`c++` makes `c` equal to `\'b\'` (98). `c + 1` is an `int` expression, so `println` prints `99`, not a character.'},
{d:1,s:'gc',q:'After line 4, how many of the two `String` objects created with `new` are eligible for garbage collection?',c:`String a = new String("x");  // line 1
String b = new String("y");  // line 2
a = b;                        // line 3
b = null;                     // line 4`,o:['0','1','2','It cannot be known'],a:[1],e:'After line 3 nothing refers to the `"x"` object, so it is eligible. The `"y"` object is still referenced by `a` after line 4, so it is not.'},
{d:1,s:'gc',q:'What does calling `System.gc()` do?',o:['It suggests that the JVM run the garbage collector, with no guarantee','It runs the garbage collector immediately','It deletes all objects that have no references','It frees memory used by static fields'],a:[0],e:'The API says calling `gc` suggests that the JVM expend effort toward recycling unused objects. It is a request; when or whether collection happens is up to the JVM.'},
{d:1,s:'conv',q:'What is printed?',c:`byte b = (byte) 200;
int i = (int) 3.99;
System.out.println(b + " " + i);`,o:['`-56 3`','`200 4`','`-56 4`','Compilation fails'],a:[0],e:'Narrowing `200` to a `byte` keeps the low 8 bits: 200 - 256 = -56. Casting a `double` to `int` truncates toward zero, so 3.99 becomes 3.'},
/* 2 Operators & decisions */
{d:2,s:'incr',q:'What is printed?',c:`int x = 5;
int y = x++ + ++x;
System.out.println(x + " " + y);`,o:['`7 12`','`7 11`','`6 11`','`7 13`'],a:[0],e:'Operands are evaluated left to right. `x++` gives 5 and sets `x` to 6; `++x` sets `x` to 7 and gives 7. So `y` is 12 and `x` is 7.'},
{d:2,s:'konst',q:'What is printed?',c:`String a = "Java";
String b = "Ja" + "va";
String c = new String("Java");
System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));`,o:['`true false true`','`false false true`','`true true true`','`false false false`'],a:[0],e:'`"Ja" + "va"` is a constant expression, computed at compile time and interned, so `a` and `b` are the same object. `new String` always creates a new object, but `equals` compares the characters.'},
{d:2,s:'andand',q:'What is printed?',c:`int i = 0;
if (i > 0 && ++i > 0) { }
if (i == 0 | ++i > 5) { }
System.out.println(i);`,o:['`0`','`1`','`2`','Compilation fails'],a:[1],e:'`&&` short-circuits: `i > 0` is false, so `++i` is skipped. The non-short-circuit `|` evaluates both operands, so the second `++i` runs: `i` is 1.'},
{d:2,s:'sw',q:'What is printed?',c:`int n = 2;
switch (n) {
    case 1: System.out.print("A");
    case 2: System.out.print("B");
    case 3: System.out.print("C"); break;
    default: System.out.print("D");
}`,o:['`B`','`BC`','`BCD`','`ABC`'],a:[1],e:'Execution starts at the matching `case 2` and falls through the following labels until a `break`, so it prints `B` and `C`.'},
{d:2,s:'sw',q:'Which THREE types can be used for the expression of a `switch` statement in Java 8?',o:['`String`','`long`','`char`','`boolean`','An enum type'],a:[0,2,4],e:'The expression must be `char`, `byte`, `short`, `int`, their wrappers, `String` or an enum type. `long`, `boolean`, `float` and `double` do not compile.'},
{d:2,s:'ifst',q:'What is printed?',c:`boolean b = false;
if (b = true) System.out.print("yes");
else System.out.print("no");`,o:['`yes`','`no`','Compilation fails','Nothing'],a:[0],e:'`b = true` is an assignment whose value is `true`, which is a valid `boolean` condition. The `if` branch runs.'},
{d:2,s:'tern',q:'What is the value of `r`?',c:`int a = 3;
String r = a > 2 ? a < 5 ? "mid" : "high" : "low";`,o:['`"mid"`','`"high"`','`"low"`','Compilation fails'],a:[0],e:'The conditional operator is right-associative: `a > 2 ? (a < 5 ? "mid" : "high") : "low"`. Both conditions are true, so `r` is `"mid"`.'},
{d:2,s:'mul',q:'What is printed by `System.out.println(2 + 3 * 4 % 5);`?',o:['`4`','`0`','`5`','`14`'],a:[0],e:'`*` and `%` have the same precedence and associate left to right: `3 * 4` is 12, `12 % 5` is 2, then `2 + 2` is 4.'},
{d:2,s:'cat',q:'What is printed by `System.out.println(1 + 2 + "3" + 4 + 5);`?',o:['`3345`','`12345`','`339`','`15`'],a:[0],e:'`+` is evaluated left to right: `1 + 2` is 3 (numeric), then `3 + "3"` is `"33"`, and from there on everything is concatenated: `"3345"`.'},
{d:2,s:'mul',q:'What is printed?',c:`double d = 10 / 4;
System.out.println(d);`,o:['`2.0`','`2.5`','`2`','Compilation fails'],a:[0],e:'`10 / 4` is integer division and gives 2. Only then is the result widened to `double`, giving `2.0`. Write `10 / 4.0` to get 2.5.'},
{d:2,s:'eq',q:'Which comparison returns `true`?',c:`StringBuilder s1 = new StringBuilder("hi");
StringBuilder s2 = new StringBuilder("hi");`,o:['`s1.toString().equals(s2.toString())`','`s1.equals(s2)`','`s1 == s2`','None of them'],a:[0],e:'`StringBuilder` does not override `equals`, so `s1.equals(s2)` compares references like `==` and is false. Converting both to `String` compares the characters.'},
/* 3 Arrays */
{d:3,s:'arrnew',q:'Which TWO array declarations compile?',o:['`int[] a = new int[3];`','`int b[] = {1, 2, 3};`','`int[] c = new int[3]{1, 2, 3};`','`int[] d = new int[];`','`int e[3];`'],a:[0,1],e:'You give either a size or an initializer, never both, and the size never goes in the declaration. `new int[]` without size or initializer does not compile.'},
{d:3,s:'arr',q:'What is printed?',c:`int[][] m = new int[3][];
m[0] = new int[2];
System.out.println(m[0][1] + " " + m[1]);`,o:['`0 null`','`0 0`','A `NullPointerException` is thrown','Compilation fails'],a:[0],e:'Only the first dimension is created, so `m[1]` is `null`. `m[0]` is a new `int[2]` whose elements default to 0.'},
{d:3,s:'arracc',q:'What happens when this code runs?',c:`int[] a = {1, 2, 3};
System.out.println(a[a.length]);`,o:['It prints `3`','It prints `0`','An `ArrayIndexOutOfBoundsException` is thrown','Compilation fails'],a:[2],e:'Valid indexes go from 0 to `length - 1`. Index 3 is checked at runtime, not at compile time, so the code compiles and then throws.'},
{d:3,s:'arr',q:'Given `int[] a = new int[5]; String s = "abc"; List<String> l = new ArrayList<>();`, which expression compiles?',o:['`a.length + s.length() + l.size()`','`a.length() + s.length + l.size()`','`a.size() + s.length() + l.length`','`a.length + s.size() + l.size()`'],a:[0],e:'An array has the field `length`, a `String` has the method `length()` and a collection has the method `size()`.'},
{d:3,s:'initv',q:'What is printed?',c:`String[] s = new String[2];
boolean[] b = new boolean[2];
System.out.println(s[0] + " " + b[1]);`,o:['`null false`','` false`','`null null`','A `NullPointerException` is thrown'],a:[0],e:'Array elements get default values: `null` for references and `false` for `boolean`. Concatenating `null` prints the text `null`.'},
{d:3,s:'arr',q:'What is printed?',c:`int[] a = {3, 1, 2};
int[] b = a;
b[0] = 9;
System.out.println(a[0]);`,o:['`9`','`3`','`1`','Compilation fails'],a:[0],e:'`b = a` copies the reference, not the array. Both variables point to the same array, so the change through `b` is visible through `a`.'},
{d:3,s:'arr',q:'What are the types of `x` and `y` in `int[] x, y[];`?',o:['`x` is `int[]` and `y` is `int[][]`','Both are `int[]`','`x` is `int` and `y` is `int[]`','Compilation fails'],a:[0],e:'Brackets after the type apply to every variable; brackets after a name add a dimension to that variable only.'},
/* 4 Loops */
{d:4,s:'dowhl',q:'What is printed?',c:`int i = 0;
do {
    i++;
} while (i < 0);
System.out.println(i);`,o:['`1`','`0`','Nothing: it loops forever','Compilation fails'],a:[0],e:'A `do/while` runs its body before testing the condition, so the body executes once even though `i < 0` is false.'},
{d:4,s:'brk',q:'What is printed?',c:`outer:
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) {
        if (j == 1) continue outer;
        if (i == 2) break outer;
        System.out.print(i + "" + j + " ");
    }
}`,o:['`00 10 `','`00 10 20 `','`00 01 10 11 `','`00 `'],a:[0],e:'For `i` = 0 and 1, `j` = 0 prints, then `j` = 1 continues the outer loop. For `i` = 2, `j` = 0 reaches `break outer`, which ends both loops.'},
{d:4,s:'forst',q:'What is printed?',c:`int[] a = {1, 2, 3};
for (int x : a) x *= 2;
System.out.println(a[0] + a[1] + a[2]);`,o:['`6`','`12`','`123`','Compilation fails'],a:[0],e:'The enhanced `for` copies each element into `x`; changing `x` does not change the array. The sum of the unchanged elements is 6.'},
{d:4,s:'unr',q:'Which TWO statements compile?',o:['`if (false) { System.out.print(1); }`','`while (false) { System.out.print(1); }`','`do { System.out.print(1); } while (false);`','`for (;false;) { System.out.print(1); }`'],a:[0,2],e:'The body of `while (false)` or of a `for` with a constant `false` condition is unreachable, which is a compile error. `if (false)` is allowed on purpose, and a `do` body is always reachable.'},
{d:4,s:'forst',q:'What is the value of `count` after the loop?',c:`int count = 0;
for (int i = 0, j = 5; i < j; i++, j--) count++;`,o:['`3`','`2`','`5`','Compilation fails'],a:[0],e:'The pairs are (0,5), (1,4) and (2,3); then (3,2) fails `i < j`. Declaring several variables of the same type in the `for` initializer is legal.'},
{d:4,s:'cme',q:'What happens when this code runs?',c:`List<String> l = new ArrayList<>(Arrays.asList("a", "b", "c"));
for (String s : l) {
    if (s.equals("a")) l.remove(s);
}
System.out.println(l);`,o:['A `ConcurrentModificationException` is thrown','It prints `[b, c]`','It prints `[a, b, c]`','Compilation fails'],a:[0],e:'The enhanced `for` uses the list\'s iterator. Removing directly from the list changes it structurally, and the next call to the iterator fails fast with `ConcurrentModificationException`. Use `removeIf` or `Iterator.remove`.'},
{d:4,s:'whl',q:'What is printed?',c:`int x = 3;
while (x-- > 0) System.out.print(x);`,o:['`210`','`321`','`3210`','`21`'],a:[0],e:'`x--` compares the old value and then decrements: 3 > 0 prints 2, 2 > 0 prints 1, 1 > 0 prints 0, and 0 > 0 ends the loop.'},
{d:4,s:'unr',q:'What is the result?',c:`int i = 0;
while (true) {
    i++;
}
System.out.println(i);`,o:['Compilation fails','It prints nothing and never ends','It prints a very large number','An exception is thrown'],a:[0],e:'A `while (true)` with no `break` can never complete normally, so the statement after it is unreachable and the code does not compile.'},
/* 5 Methods & encapsulation */
{d:5,s:'call',q:'What is printed?',c:`static void change(int n, StringBuilder sb) {
    n = 10;
    sb.append("!");
}
public static void main(String[] args) {
    int n = 1;
    StringBuilder sb = new StringBuilder("hi");
    change(n, sb);
    System.out.println(n + " " + sb);
}`,o:['`1 hi!`','`10 hi!`','`1 hi`','`10 hi`'],a:[0],e:'Java passes arguments by value. The method gets a copy of `n`, so the caller\'s `n` stays 1. It also gets a copy of the reference, which still points to the same `StringBuilder`, so the append is visible.'},
{d:5,s:'ovl',q:'Which method is called by `m(5)`?',c:`static void m(long x)    { System.out.print("long"); }
static void m(Integer x) { System.out.print("Integer"); }
static void m(Object x)  { System.out.print("Object"); }`,o:['`m(long)`','`m(Integer)`','`m(Object)`','The call is ambiguous'],a:[0],e:'Overload resolution first tries methods that need no boxing or varargs. Widening `int` to `long` qualifies in that first phase, so it wins over boxing to `Integer`.'},
{d:5,s:'stat',q:'What is the result?',c:`public class Counter {
    int count;
    static void inc() { count++; }
}`,o:['Compilation fails','It compiles; `count` is shared','It compiles, but `inc()` throws at runtime','It compiles only if `count` is `final`'],a:[0],e:'A static method has no `this`, so it cannot refer to the instance field `count` without an object reference.'},
{d:5,s:'defctor',q:'What is the result of `new Box()`?',c:`public class Box {
    int size;
    Box(int size) { this.size = size; }
}`,o:['Compilation fails','A `Box` with `size` 0 is created','A `Box` with `size` 1 is created','An exception is thrown at runtime'],a:[0],e:'The compiler adds a default no-argument constructor only when a class declares no constructors. `Box` declares one, so `new Box()` does not compile.'},
{d:5,s:'access',q:'Which access level makes a member visible only to classes in the same package?',o:['No modifier (package-private)','`private`','`protected`','`public`'],a:[0],e:'Without a modifier, a member is accessible only inside its package. `protected` adds subclasses in other packages; `private` limits access to the class.'},
{d:5,s:'newinst',q:'What is printed?',c:`public class Init {
    static { System.out.print("S "); }
    { System.out.print("I "); }
    Init() { System.out.print("C "); }
    public static void main(String[] args) {
        new Init();
        new Init();
    }
}`,o:['`S I C I C `','`S I C S I C `','`I C I C S `','`S C I C I `'],a:[0],e:'The static initializer runs once when the class is initialized. For every new object, instance initializers run before the rest of the constructor body.'},
{d:5,s:'vararg',q:'Which method declaration compiles?',o:['`void m(String s, int... n)`','`void m(int... n, String s)`','`void m(int... a, int... b)`','`void m(int[]... n, String s)`'],a:[0],e:'A method can have only one variable-arity parameter, and it must be the last one.'},
{d:5,s:'access',q:'Which TWO changes make the class below immutable?',c:`public class Point {
    public int x;
    public void setX(int x) { this.x = x; }
}`,o:['Make the field `private final` and set it in a constructor','Remove the `setX` method','Make the field `protected`','Add a no-argument constructor'],a:[0,1],e:'An immutable class hides its state (`private`), sets it once (`final`, in a constructor) and offers no method that changes it. Marking the class `final` also stops subclasses from adding mutability.'},
{d:5,s:'ector',q:'What is the result?',c:`public class P {
    P() {
        System.out.print("a");
        this(1);
    }
    P(int x) { }
}`,o:['Compilation fails','It prints `a`','It prints nothing','A `StackOverflowError` is thrown'],a:[0],e:'An explicit constructor invocation, `this(...)` or `super(...)`, must be the first statement of a constructor body.'},
/* 6 Inheritance */
{d:6,s:'ovr',q:'What is printed?',c:`class A { String name() { return "A"; } }
class B extends A { String name() { return "B"; } }
// in main:
A a = new B();
System.out.println(a.name());`,o:['`B`','`A`','`AB`','Compilation fails'],a:[0],e:'Instance methods are chosen at runtime by the class of the object, not by the type of the reference. The object is a `B`.'},
{d:6,s:'field',q:'What is printed?',c:`class A { String s = "A"; }
class B extends A { String s = "B"; }
// in main:
A a = new B();
System.out.println(a.s + ((B) a).s);`,o:['`AB`','`BB`','`AA`','A `ClassCastException` is thrown'],a:[0],e:'Fields are not polymorphic: which field is accessed depends on the compile-time type of the expression. `a.s` uses `A`\'s field; the cast to `B` uses `B`\'s field.'},
{d:6,s:'superc',q:'What is the result?',c:`class Parent {
    Parent(int x) { }
}
class Child extends Parent {
    Child() { }
}`,o:['Compilation fails','It compiles; `x` is 0','It compiles only if `Parent` is abstract','An exception is thrown at runtime'],a:[0],e:'A constructor without `this(...)` or `super(...)` starts with an implicit `super()`. `Parent` has no no-argument constructor, so `Child()` must call `super(someInt)`.'},
{d:6,s:'cce',q:'What happens?',c:`Object o = "hi";
Integer i = (Integer) o;`,o:['A `ClassCastException` is thrown at runtime','Compilation fails','`i` is `null`','`i` is 0'],a:[0],e:'Casting `Object` to `Integer` is allowed at compile time, because the object could be an `Integer`. At runtime the object is a `String`, so the cast fails.'},
{d:6,s:'abs',q:'Which TWO statements about abstract classes are true?',o:['An abstract class can have a constructor','An abstract class can be instantiated with `new`','An abstract method can be declared `final`','An abstract class can contain concrete methods'],a:[0,3],e:'An abstract class cannot be instantiated, but its constructors run when a subclass is created, and it may mix concrete and abstract methods. `abstract` with `final`, `private` or `static` on a method does not compile.'},
{d:6,s:'iface',q:'Which TWO method declarations compile inside a Java 8 interface?',o:['`default void log() { }`','`static void util() { }`','`private void help() { }`','`protected void run();`'],a:[0,1],e:'Java 8 interfaces may have abstract, `default` and `static` methods, all implicitly `public`. Private interface methods arrived in Java 9, and `protected` is never allowed.'},
{d:6,s:'ifield',q:'What is the result?',c:`interface Limits { int MAX = 5; }
public class App implements Limits {
    public static void main(String[] args) {
        MAX = 6;
        System.out.println(MAX);
    }
}`,o:['Compilation fails','It prints `6`','It prints `5`','An exception is thrown at runtime'],a:[0],e:'Every field of an interface is implicitly `public static final`, so `MAX` cannot be assigned.'},
{d:6,s:'ovrreq',q:'What is the result?',c:`class A { public void m() { } }
class B extends A { void m() { } }`,o:['Compilation fails','It compiles','It compiles with a warning','It compiles only if `B` is abstract'],a:[0],e:'An overriding method must not have weaker access than the method it overrides. `B.m()` is package-private while `A.m()` is `public`.'},
{d:6,s:'superc',q:'What is printed by `new C();`?',c:`class A { A() { System.out.print("A"); } }
class B extends A { B() { System.out.print("B"); } }
class C extends B { C() { super(); System.out.print("C"); } }`,o:['`ABC`','`CBA`','`C`','`BC`'],a:[0],e:'Each constructor first calls its superclass constructor (implicitly or with `super()`), so construction runs from `A` down to `C`.'},
{d:6,s:'inst',q:'What is the result?',c:`String s = "x";
if (s instanceof Integer) System.out.print("int");`,o:['Compilation fails','It prints nothing','It prints `int`','A `ClassCastException` is thrown'],a:[0],e:'If a cast from the expression type to the target type would be a compile error, `instanceof` is a compile error too. `String` and `Integer` are unrelated final classes.'},
{d:6,s:'hide',q:'What is printed?',c:`class A { static String id() { return "A"; } }
class B extends A { static String id() { return "B"; } }
// in main:
A a = new B();
System.out.println(a.id());`,o:['`A`','`B`','Compilation fails','`AB`'],a:[0],e:'Static methods are hidden, not overridden. The call is resolved from the reference type `A` at compile time.'},
{d:6,s:'iface',q:'Class `C` implements interfaces `X` and `Y`. Both declare `default void hi()`. `C` does not declare `hi()`. What happens?',o:['Compilation fails: `C` must override `hi()`','`X.hi()` is used because it is listed first','`Y.hi()` is used because it is listed last','It compiles; the call fails at runtime'],a:[0],e:'When a class inherits two default methods with the same signature and neither is more specific, it must override the method; it can call one with `X.super.hi()`.'},
/* 7 Exceptions */
{d:7,s:'exc',q:'Which TWO are checked exceptions?',o:['`IOException`','`NullPointerException`','`Exception`','`ArithmeticException`','`IllegalArgumentException`'],a:[0,2],e:'Checked exceptions are `Throwable` and its subclasses except `RuntimeException`, `Error` and their subclasses. NPE, `ArithmeticException` and `IllegalArgumentException` extend `RuntimeException`.'},
{d:7,s:'tryst',q:'What is the result?',c:`try {
    new java.io.FileReader("a.txt");
} catch (Exception e) {
    System.out.print("E");
} catch (java.io.IOException e) {
    System.out.print("IO");
}`,o:['Compilation fails','It prints `E`','It prints `IO`','It prints `EIO`'],a:[0],e:'`IOException` is a subclass of `Exception`, so the second `catch` can never be reached. A catch for a subclass must come before a catch for its superclass.'},
{d:7,s:'fin',q:'What is printed?',c:`static int f() {
    try {
        return 1;
    } finally {
        System.out.print("F");
    }
}
// in main:
System.out.println(f());`,o:['`F1`','`1F`','`1`','Compilation fails'],a:[0],e:'The `return` value is computed, then the `finally` block runs before the method actually returns, so `F` is printed before `println` prints 1.'},
{d:7,s:'fin',q:'What does `g()` return?',c:`static int g() {
    int x = 1;
    try {
        return x;
    } finally {
        x = 2;
    }
}`,o:['`1`','`2`','Compilation fails','It depends on the JVM'],a:[0],e:'The value of `x` (1) is saved when `return x` runs. Changing the variable in `finally` does not change the saved value. Only a `return` inside `finally` would replace it.'},
{d:7,s:'tryst',q:'What is printed?',c:`try {
    System.out.print("a");
    int x = 5 / 0;
    System.out.print("b");
} catch (ArithmeticException e) {
    System.out.print("c");
} finally {
    System.out.print("d");
}
System.out.print("e");`,o:['`acde`','`abcde`','`acd`','`ade`'],a:[0],e:'Integer division by zero throws `ArithmeticException`, so `b` is skipped. The exception is caught (`c`), `finally` runs (`d`) and execution continues normally (`e`).'},
{d:7,s:'ovrreq',q:'What is the result?',c:`class A { void m() throws java.io.IOException { } }
class B extends A { void m() throws Exception { } }`,o:['Compilation fails','It compiles','It compiles only if `m` is public','It compiles, but calling `B.m()` throws'],a:[0],e:'An overriding method cannot declare a checked exception that is broader than, or not covered by, those of the overridden method. `Exception` is broader than `IOException`.'},
{d:7,s:'soe',q:'A method calls itself with no end condition. What is thrown?',o:['`StackOverflowError`','`OutOfMemoryError`','`IllegalStateException`','`RuntimeException`'],a:[0],e:'Each call adds a stack frame; when the thread stack is full, the JVM throws `StackOverflowError`. It is an `Error`, not an `Exception`, and programs normally should not catch it.'},
{d:7,s:'throwsc',q:'What is the result?',c:`public class T {
    static void check() {
        throw new Exception("bad");
    }
}`,o:['Compilation fails','It compiles','It compiles, and `check()` returns normally','It compiles if `check` is not called'],a:[0],e:'`Exception` is checked, so a method that throws it must catch it or declare it with `throws Exception`.'},
{d:7,s:'nfe',q:'Which exception does `Integer.parseInt("12a")` throw?',o:['`NumberFormatException`','`ClassCastException`','`IllegalStateException`','`ArithmeticException`'],a:[0],e:'`parseInt` throws `NumberFormatException` when the string is not a parsable integer. It extends `IllegalArgumentException`, so it is unchecked.'},
/* 8 Java API */
{d:8,s:'str',q:'What is printed?',c:`String s = "java";
s.toUpperCase();
s.concat("8");
System.out.println(s);`,o:['`java`','`JAVA8`','`java8`','`JAVA`'],a:[0],e:'`String` objects are immutable. `toUpperCase` and `concat` return new strings, which are discarded here, so `s` is unchanged.'},
{d:8,s:'sb',q:'What is printed?',c:`StringBuilder sb = new StringBuilder("abc");
sb.append("de").insert(1, "-").reverse();
System.out.println(sb);`,o:['`edcb-a`','`a-bcde`','`edc-ba`','`abcde`'],a:[0],e:'`StringBuilder` methods change the same object and return it: `abcde`, then `a-bcde`, then reversed `edcb-a`.'},
{d:8,s:'str',q:'What does `"Programmer".substring(3, 6)` return?',o:['`"gra"`','`"gram"`','`"ogr"`','`"ram"`'],a:[0],e:'The begin index is included and the end index is excluded, so the result is the characters at 3, 4 and 5: `g`, `r`, `a`.'},
{d:8,s:'str',q:'What is printed?',c:`System.out.println("banana".indexOf("an", 2) + "banana".charAt(5));`,o:['`100`','`3a`','`4a`','`3`'],a:[0],e:'`indexOf("an", 2)` searches from index 2 and finds index 3. `charAt(5)` is the `char` `\'a\'` (97). An `int` plus a `char` is numeric addition: 3 + 97 = 100.'},
{d:8,s:'str',q:'What is printed?',c:`String s = null;
s += "x";
System.out.println(s);`,o:['`nullx`','`x`','A `NullPointerException` is thrown','Compilation fails'],a:[0],e:'String concatenation converts a `null` reference to the text `"null"`, so `s += "x"` gives `"nullx"`.'},
{d:8,s:'ld',q:'What is printed?',c:`LocalDate d = LocalDate.of(2024, 1, 31);
d.plusMonths(1);
System.out.println(d);`,o:['`2024-01-31`','`2024-02-29`','`2024-03-02`','A `DateTimeException` is thrown'],a:[0],e:'`LocalDate` is immutable: `plusMonths` returns a new date, which is discarded here.'},
{d:8,s:'ld',q:'What does `LocalDate.of(2024, 1, 31).plusMonths(1)` return?',o:['`2024-02-29`','`2024-03-02`','`2024-02-31`','A `DateTimeException` is thrown'],a:[0],e:'`plusMonths` adjusts the day to the last valid day of the resulting month when the day would be invalid. February 2024 has 29 days.'},
{d:8,s:'ld',q:'What happens when `LocalDate.of(2023, 13, 1)` runs?',o:['A `DateTimeException` is thrown','It returns `2024-01-01`','It returns `2023-12-01`','Compilation fails'],a:[0],e:'Months go from 1 to 12. The value is checked at runtime, and an invalid field value throws `DateTimeException`.'},
{d:8,s:'ld',q:'How do you get a `LocalDate` for today?',o:['`LocalDate.now()`','`new LocalDate()`','`LocalDate.today()`','`LocalDate.getInstance()`'],a:[0],e:'`java.time` classes have no public constructors; you use static factory methods such as `now()` and `of()`. There is no `today()` method.'},
{d:8,s:'per',q:'What is printed?',c:`Period p = Period.ofDays(1).ofWeeks(2);
System.out.println(p);`,o:['`P14D`','`P15D`','`P2W1D`','Compilation fails'],a:[0],e:'`ofWeeks` is a static method; calling it on an instance ignores that instance. The result is a period of 14 days, printed as `P14D`.'},
{d:8,s:'dtf',q:'What is printed?',c:`LocalDate d = LocalDate.of(2025, 3, 5);
System.out.println(d.format(DateTimeFormatter.ofPattern("dd/MM/yyyy")));`,o:['`05/03/2025`','`5/3/2025`','`03/05/2025`','A `DateTimeException` is thrown'],a:[0],e:'`dd` and `MM` print the day and month with two digits, `yyyy` the year. Lowercase `mm` would mean minutes.'},
{d:8,s:'dtf',q:'What happens?',c:`LocalDate d = LocalDate.of(2025, 3, 5);
System.out.println(d.format(DateTimeFormatter.ofPattern("HH:mm")));`,o:['An exception is thrown at runtime','It prints `00:00`','It prints `12:00`','Compilation fails'],a:[0],e:'A `LocalDate` has no time fields, so formatting hours and minutes fails at runtime with `UnsupportedTemporalTypeException`, a subclass of `DateTimeException`.'},
{d:8,s:'al',q:'What is printed?',c:`List<Integer> l = new ArrayList<>();
l.add(10); l.add(20); l.add(30);
l.remove(1);
l.remove(Integer.valueOf(10));
System.out.println(l);`,o:['`[30]`','`[20, 30]`','`[10, 30]`','`[20]`'],a:[0],e:'`remove(1)` with an `int` removes by index (20 goes). `remove(Integer.valueOf(10))` removes the object equal to 10. Only 30 remains.'},
{d:8,s:'al',q:'Which declaration compiles?',o:['`List<Integer> l = new ArrayList<>();`','`List<int> l = new ArrayList<>();`','`ArrayList<Integer> l = new List<>();`','`List<Integer> l = new ArrayList<int>();`'],a:[0],e:'Type arguments must be reference types, so use the wrapper `Integer`. `List` is an interface and cannot be instantiated.'},
{d:8,s:'arrays',q:'What happens?',c:`List<String> l = Arrays.asList("a", "b");
l.add("c");`,o:['An `UnsupportedOperationException` is thrown','`l` becomes `[a, b, c]`','Compilation fails','An `ArrayIndexOutOfBoundsException` is thrown'],a:[0],e:'`Arrays.asList` returns a fixed-size list backed by the array. `set` works, but `add` and `remove` throw `UnsupportedOperationException`.'},
{d:8,s:'lambda',q:'Which TWO are valid lambda expressions for a `Predicate<String>`?',o:['`s -> s.isEmpty()`','`(String s) -> { return s.isEmpty(); }`','`s -> { s.isEmpty() }`','`(s) -> return s.isEmpty();`','`String s -> s.isEmpty()`'],a:[0,1],e:'An expression body needs no `return`. A block body needs `return` and semicolons. A typed parameter must be inside parentheses.'},
{d:8,s:'rmif',q:'What is printed?',c:`List<String> l = new ArrayList<>(Arrays.asList("ant", "bee", "cat", "dog"));
l.removeIf(s -> s.contains("a"));
System.out.println(l);`,o:['`[bee, dog]`','`[ant, cat]`','`[bee, cat, dog]`','A `ConcurrentModificationException` is thrown'],a:[0],e:'`removeIf` removes every element for which the predicate returns true: `ant` and `cat`.'},
{d:8,s:'effin',q:'What is the result?',c:`int count = 0;
Predicate<String> p = s -> s.length() > count;
count++;`,o:['Compilation fails','It compiles; `p` uses 0','It compiles; `p` uses 1','An exception is thrown when `p` is created'],a:[0],e:'A local variable used in a lambda must be final or effectively final. `count++` makes it not effectively final, so the lambda does not compile.'},
{d:8,s:'pred',q:'Which is the single abstract method of `java.util.function.Predicate<T>`?',o:['`boolean test(T t)`','`boolean apply(T t)`','`void accept(T t)`','`T get()`'],a:[0],e:'`Predicate` is a functional interface whose functional method is `test`. `and`, `or` and `negate` are default methods.'},
{d:8,s:'sb',q:'What is printed?',c:`StringBuilder sb = new StringBuilder(10);
System.out.println(sb.length());`,o:['`0`','`10`','`16`','Compilation fails'],a:[0],e:'The `int` argument sets the initial capacity, not the content. The builder is empty, so `length()` is 0.'},
{d:8,s:'ldt',q:'Which line fails at runtime or does not compile?',c:`LocalDateTime a = LocalDateTime.of(2025, 1, 1, 10, 30);   // line 1
LocalTime b = LocalTime.of(10, 30);                         // line 2
LocalDate c = a.toLocalDate();                              // line 3
LocalTime d = b.plusDays(1);                                // line 4`,o:['Line 4','Line 1','Line 2','Line 3'],a:[0],e:'`LocalTime` only has time-based methods such as `plusHours` and `plusMinutes`. `LocalDateTime.toLocalDate()` exists, so line 3 is fine.'},
{d:0,s:'intro',q:'Which TWO are features of the Java language?',o:['Object orientation: programs are built from classes and objects','Automatic memory management through garbage collection','Pointer arithmetic on object addresses','A class can extend several classes at once'],a:[0,1],e:'Java is object-oriented and frees unused objects with the garbage collector. It has no pointer arithmetic, and a class extends only one class; a type can have several supertypes only through interfaces.'},
{d:0,s:'access',q:'Which class design applies encapsulation?',o:['`private` fields, read and changed through `public` methods','`public` fields so any class can change them','`protected` fields and no methods','`public static` fields shared by every object'],a:[0],e:'Encapsulation hides the state of an object: fields are `private`, and other classes reach them only through methods, which can check the values.'},
{d:6,s:'inh',q:'Which TWO are benefits of inheritance?',o:['A subclass reuses the fields and methods of its superclass','Code written for the superclass type also works with subclass objects','A subclass can use the `private` members of its superclass','A class can inherit from several classes at once'],a:[0,1],e:'Inheritance gives code reuse and lets a subclass object stand where the superclass is expected (polymorphism). `private` members are not inherited, and a class extends only one class.'},
{d:7,s:'exc',q:'Which is an advantage of exception handling in Java?',o:['Error-handling code is kept apart from the normal flow of the program','Exceptions make the program run faster','Checked exceptions never need to be handled or declared','The compiler fixes the errors it finds'],a:[0],e:'With `try`/`catch`, normal code and error-handling code are separate. Exceptions also travel up the call stack to a method that can handle them, and related errors can be grouped by type.'},
{d:4,s:'dowhl',q:'Which loop always runs its body at least once?',o:['`do/while`','`while`','Basic `for`','Enhanced `for`'],a:[0],e:'A `do/while` tests its condition after the body. `while` and `for` test it before, so their body may never run, and an enhanced `for` does nothing on an empty array or collection.'},
{d:4,s:'forst',q:'You must print each element of an array together with its position. Which loop cannot do it by itself?',o:['Enhanced `for`','Basic `for` with `i < a.length`','`while` with a counter','Any of them can'],a:[0],e:'The enhanced `for` gives each element but not its index. Use a basic `for`, or a `while` with a counter, when you need the position, want to go backwards or want to skip elements.'}
];

/* Flashcards: [domain, question, answer, sourceKey, example?] */
const C=[
[0,'What is the exact signature of a launchable `main` method?','`public static void main(String[] args)`. Modifier order is free, the parameter can be `String... args`, and any parameter name works.','main',`public static void main(String[] args) { }
static public void main(String... a) { }   // also valid`],
[0,'What does `args` contain for `java App x y`?','Only the arguments: `args[0]` is `"x"`, `args[1]` is `"y"`, and `args.length` is 2. The class name is not included.','main'],
[0,'How long does a local variable live?','From its declaration to the end of the block `{}` that contains it. Variables declared in a `for` header die with the loop.','scope',`for (int i = 0; i < 3; i++) { int x = i; }
// i and x do not exist here`],
[0,'In which order do `package`, `import` and classes go in a file?','`package` first (at most one), then `import` declarations, then the type declarations.','cu'],
[0,'How many `public` top-level classes can one file have?','At most one, and the file must be named after it. Other top-level classes in the file are package-private.','top'],
[0,'Does `import java.util.*;` import `java.util.function.Predicate`?','No. A wildcard imports the types of one package, never its subpackages.','imp'],
[0,'Which package is imported automatically?','`java.lang` (`String`, `Math`, `System`, `Integer`...).','imp'],
[0,'Why is Java platform independent?','`javac` compiles to bytecode (`.class`), which any JVM runs on any operating system.','exam'],
[1,'What are the 8 primitive types and their sizes?','`byte` 8, `short` 16, `char` 16 (unsigned), `int` 32, `long` 64, `float` 32, `double` 64 bits, and `boolean`.','prim'],
[1,'What type is the literal `5`? And `5.0`?','`5` is an `int` and `5.0` is a `double`. Use `5L` for `long` and `5.0f` for `float`.','lit',`long l = 3_000_000_000L;  // without L: does not compile
float f = 3.14f;           // without f: does not compile`],
[1,'Where can underscores go in a numeric literal?','Only between digits: `1_000`. Not at the start or end, not next to `.`, `L`, `f` or the `0x` prefix.','lit'],
[1,'What are the prefixes for binary, octal and hexadecimal literals?','`0b` binary, `0` octal, `0x` hexadecimal: `0b101` is 5, `010` is 8, `0x10` is 16.','lit'],
[1,'When do you need a cast between primitives?','When narrowing (for example `double` to `int`, or `int` to `byte`). Widening is automatic. A constant `int` that fits can be assigned to `byte`, `short` or `char` without a cast.','conv',`byte b = 10;         // constant that fits: OK
int i = 300; byte c = (byte) i;   // cast needed: 44`],
[1,'What is the type of `byte + byte`?','`int`. Arithmetic promotes `byte`, `short` and `char` to `int`, so `b = b + 1` needs a cast but `b += 1` does not.','comp'],
[1,'What are the default values of fields and array elements?','`0` for numbers, `0.0` for floating point, `false`, `\'\\u0000\'` for `char`, and `null` for references.','initv'],
[1,'Do local variables have default values?','No. Reading a local variable before it is definitely assigned does not compile.','da'],
[1,'When is an object eligible for garbage collection?','When no live thread can reach it through any reference, for example after its last reference is reassigned or set to `null`.','gc'],
[1,'Does `System.gc()` force garbage collection?','No. It only suggests it; the JVM decides if and when.','gc'],
[1,'`Integer.parseInt("5")` or `Integer.valueOf("5")`: what does each return?','`parseInt` returns an `int`; `valueOf` returns an `Integer` object. Both throw `NumberFormatException` for bad input.','integer'],
[2,'What is the difference between `x++` and `++x`?','`x++` returns the old value and then increments; `++x` increments and returns the new value.','incr',`int x = 5;
int y = x++ + ++x;   // 5 + 7 = 12, x is 7`],
[2,'In which order are operands evaluated?','Left to right, after precedence and parentheses group them.','eval'],
[2,'How does `+` behave when a `String` appears?','Left to right: numbers are added until the first `String`, then everything is concatenated. `1 + 2 + "3"` is `"33"`.','cat'],
[2,'`==` or `equals()` on `String`?','`==` compares references; `equals()` compares characters. Compile-time constants such as `"Ja" + "va"` are interned, so `==` can be true for them.','konst'],
[2,'What is the difference between `&&` and `&`?','`&&` short-circuits (skips the right side if the left is false); `&` always evaluates both sides. The same applies to `||` and `|`.','andand'],
[2,'Which types can a `switch` use in Java 8?','`char`, `byte`, `short`, `int`, their wrappers, `String` and enum types. Not `long`, `boolean`, `float` or `double`.','sw'],
[2,'What happens in a `switch` without `break`?','Execution falls through into the following `case` labels until a `break` or the end.','sw'],
[2,'What must a `case` label be?','A compile-time constant (literal, `final` variable initialized with a constant, or enum name) compatible with the switch type, with no duplicates.','sw'],
[2,'Does `if (b = true)` compile when `b` is a `boolean`?','Yes. It assigns `true` and the condition is always true. With an `int`, `if (x = 5)` does not compile.','ifst'],
[2,'How do you read `a ? b ? x : y : z`?','The conditional operator associates to the right: `a ? (b ? x : y) : z`.','tern'],
[2,'What is `10 / 4`? And `10 % 4`?','`10 / 4` is 2 (integer division) and `10 % 4` is 2. `10 / 4.0` is 2.5. Integer division by zero throws `ArithmeticException`.','mul'],
[3,'Which array declarations are valid?','`int[] a;` and `int a[];`. Create with a size `new int[3]` or an initializer `{1, 2, 3}` / `new int[]{1, 2, 3}`, never both.','arrnew',`int[] a = new int[3];
int[] b = {1, 2, 3};
int[] c = new int[]{1, 2, 3};
// int[] d = new int[3]{1, 2, 3};  does not compile`],
[3,'How do you get the length of an array, a `String` and a `List`?','`array.length` (field), `string.length()` (method), `list.size()` (method).','arr'],
[3,'What happens with an index outside the array?','It compiles and throws `ArrayIndexOutOfBoundsException` at runtime.','arracc'],
[3,'What does `new int[3][]` create?','An array of 3 rows that are all `null` until you create them. Rows can have different lengths.','arrnew',`int[][] m = new int[3][];
m[0] = new int[2];   // m[1] is still null`],
[3,'What does `int[] x, y[];` declare?','`x` is `int[]` and `y` is `int[][]`.','arr'],
[3,'What does `int[] b = a;` copy?','Only the reference. Both variables point to the same array.','arr'],
[4,'How many times does a `do/while` body run at least?','Once: the condition is tested after the body. The statement ends with `;`.','dowhl'],
[4,'Are the three parts of a `for` header optional?','Yes. `for (;;)` is an infinite loop. The initializer can declare several variables of one type.','forst'],
[4,'Can an enhanced `for` change the elements of an array?','No. The loop variable is a copy; reassigning it does not change the array or collection.','forst'],
[4,'What do `break` and `continue` with a label do?','`break label` leaves the labeled loop; `continue label` starts its next iteration.','brk',`outer:
for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
        if (j == 1) continue outer;`],
[4,'Which loops make the next statement unreachable?','`while (true)` or `for (;;)` without a `break`. The body of `while (false)` is also unreachable. Both are compile errors.','unr'],
[4,'Can you remove items from an `ArrayList` inside an enhanced `for`?','Usually it throws `ConcurrentModificationException`. Use `removeIf` or `Iterator.remove()`.','cme'],
[5,'How does Java pass arguments?','Always by value. For objects, the value is a copy of the reference: the method can change the object, but not the caller\'s variable.','call'],
[5,'What makes two methods overloaded?','Same name and a different parameter list. A different return type alone does not compile.','ovl'],
[5,'In what order does the compiler pick an overload?','Exact match, then widening, then boxing, then varargs.','ovl',`static void m(long x)    { }
static void m(Integer x) { }
m(5);   // m(long): widening beats boxing`],
[5,'What can a `static` method not do?','Use `this` or instance members without an object reference.','stat'],
[5,'When does a class get a default constructor?','Only when it declares no constructor at all. It has no parameters and calls `super()`.','defctor'],
[5,'Where must `this(...)` or `super(...)` go?','As the first statement of a constructor; only one of them.','ector'],
[5,'What are the access levels from narrowest to widest?','`private` (class), package-private (no modifier), `protected` (package + subclasses), `public` (everywhere).','access'],
[5,'In what order do initializers run when you create an object?','Static initializers once when the class is initialized; then, for each object, the superclass constructor, instance initializers and field initializers in source order, then the constructor body.','newinst'],
[5,'What are the rules for varargs?','One per method, and it must be the last parameter. Inside the method it is an array; with no arguments it is empty.','vararg'],
[5,'How do you make a class encapsulated? And immutable?','Encapsulated: `private` fields with public getters and setters. Immutable: `private final` fields set in the constructor, no setters, and a `final` class.','access'],
[6,'Which method runs: the reference type or the object type?','For instance methods, the object\'s class at runtime. Fields and static methods use the reference type.','ovr'],
[6,'What are the rules for overriding?','Same signature, same return type or a subtype, access not weaker, and no new or broader checked exceptions.','ovrreq'],
[6,'Can you override `static`, `private` or `final` methods?','No. A static method with the same signature is hidden; a private one is not inherited; a final one cannot be overridden.','hide'],
[6,'When is a cast needed between classes?','Downcasting (superclass to subclass) needs an explicit cast and can throw `ClassCastException`. Upcasting is automatic. Casting between unrelated classes does not compile.','cast'],
[6,'What happens if the parent has no no-argument constructor?','Every child constructor must call `super(args)` explicitly, or it does not compile.','superc'],
[6,'What can an abstract class have?','Constructors, fields, concrete and abstract methods. It cannot be instantiated. An abstract method cannot be `private`, `final` or `static`.','abs'],
[6,'What can a Java 8 interface contain?','Constants (`public static final`), abstract methods, `default` methods and `static` methods. No private methods (Java 9) and no instance fields.','iface',`interface Shape {
    double PI = 3.14;            // public static final
    double area();               // public abstract
    default String name() { return "shape"; }
    static Shape unit() { return () -> 1; }
}`],
[6,'How do you call an interface\'s static method?','With the interface name: `Shape.unit()`. It is not inherited by implementing classes.','iface'],
[7,'Checked, unchecked or error: how do you tell?','`RuntimeException` and its subclasses are unchecked; `Error` and its subclasses are errors; every other `Exception` is checked and must be caught or declared.','exc'],
[7,'Name four common unchecked exceptions.','`NullPointerException`, `ArithmeticException`, `ArrayIndexOutOfBoundsException`, `ClassCastException` (also `IllegalArgumentException` and `NumberFormatException`).','exc'],
[7,'What does a `try` need?','At least one `catch` or a `finally`.','tryst'],
[7,'In what order must `catch` blocks go?','Subclasses before superclasses. Otherwise the later catch is unreachable and does not compile.','tryst'],
[7,'When does `finally` run?','After the `try` (and any `catch`), even after a `return` or an exception, unless the JVM stops, for example with `System.exit()`.','fin',`try { return 1; }
finally { System.out.print("F"); }   // prints F, then returns 1`],
[7,'Can an overriding method declare more exceptions?','It can declare fewer or narrower checked exceptions, or any unchecked ones, but not broader or new checked exceptions.','ovrreq'],
[7,'What are the advantages of exception handling?','It separates error-handling code from normal code, propagates errors up the call stack and groups error types.','exc'],
[8,'Which common `String` methods should you know?','`length`, `charAt`, `indexOf`, `substring`, `equals`, `equalsIgnoreCase`, `startsWith`, `endsWith`, `contains`, `replace`, `trim`, `toUpperCase`, `toLowerCase`. All return new values.','str'],
[8,'Is the end index of `substring` included?','No: `"Programmer".substring(3, 6)` is `"gra"` (indexes 3 to 5).','str'],
[8,'Which `StringBuilder` methods modify the object?','`append`, `insert`, `delete`, `deleteCharAt`, `reverse`, `replace`, `setLength`. They return the same builder, so calls can be chained.','sb',`StringBuilder sb = new StringBuilder("abc");
sb.append("de").insert(1, "-").reverse();   // "edcb-a"`],
[8,'Does `StringBuilder` override `equals`?','No. Two builders with the same text are not `equals`; compare `toString()` values.','obj'],
[8,'How do you create `LocalDate`, `LocalTime` and `LocalDateTime` objects?','With `now()` or `of(...)`; their constructors are not public. Months go from 1 to 12.','ld',`LocalDate d = LocalDate.of(2025, Month.MARCH, 5);
LocalTime t = LocalTime.of(10, 30);
LocalDateTime dt = LocalDateTime.of(d, t);`],
[8,'Are `java.time` objects mutable?','No. `plusDays`, `minusMonths` and similar methods return a new object; ignoring the result changes nothing.','ld'],
[8,'What does `Period` represent?','A date-based amount in years, months and days, printed like `P1Y2M3D`. The `of...` methods are static and do not chain.','per'],
[8,'Which pattern letters does `DateTimeFormatter` use most?','`yyyy` year, `MM` month, `dd` day, `HH` hour (0-23), `mm` minute, `ss` second.','dtf'],
[8,'Which `ArrayList` methods should you know?','`add`, `add(index, e)`, `get`, `set`, `remove(index)`, `remove(Object)`, `size`, `contains`, `indexOf`, `clear`, `isEmpty`.','al'],
[8,'`list.remove(1)` on a `List<Integer>`: index or value?','Index. To remove the value 1, use `list.remove(Integer.valueOf(1))`.','al'],
[8,'What can you not do with `Arrays.asList(...)`?','Change its size: `add` and `remove` throw `UnsupportedOperationException`. `set` works.','arrays'],
[8,'What does a lambda look like?','`params -> body`. One untyped parameter needs no parentheses; typed parameters do. A block body needs `return` and `;`.','lambda',`Predicate<String> p1 = s -> s.isEmpty();
Predicate<String> p2 = (String s) -> { return s.isEmpty(); };`],
[8,'Which method does `Predicate<T>` define?','`boolean test(T t)`, plus default methods `and`, `or` and `negate`.','pred'],
[8,'Which local variables can a lambda use?','Only final or effectively final ones: variables never assigned after their initialization.','effin'],
[0,'Which features of Java does the exam ask about?','Platform independence (bytecode runs on any JVM), object orientation (classes and objects), encapsulation (private fields, public methods), automatic memory management (garbage collection) and no pointer arithmetic.','intro'],
[6,'What are the benefits of inheritance?','Code reuse, one common type for polymorphism, and easier maintenance: a change in the superclass reaches every subclass. Private members are not inherited.','inh'],
[4,'How do the four loops compare?','`while` tests first and may run 0 times. `do/while` tests after, so it runs at least once. `for` keeps the counter in one line. Enhanced `for` visits each element, with no index.','forst']
];

/* Drag & drop sets for the pocket app */
const G=[
{d:7,s:'exc',t:'Checked, unchecked or error?',z:['Checked','Unchecked','Error'],c:[['IOException',0],['FileNotFoundException',0],['Exception',0],['NullPointerException',1],['ArithmeticException',1],['NumberFormatException',1],['StackOverflowError',2],['ExceptionInInitializerError',2]],e:'RuntimeException and its subclasses are unchecked, Error and its subclasses are errors, and every other Exception is checked.'},
{d:1,s:'lit',t:'Does it compile?',z:['Compiles','Does not compile'],c:[['int i = 1_000;',0],['float f = 1.5;',1],['long l = 10L;',0],['byte b = 200;',1],["char c = 'A' + 1;",0],['boolean b = 0;',1],['double d = 5;',0],['int x = 3.0;',1]],e:'Widening and constants that fit are fine. A double literal into float, a value too large for byte, an int into boolean and a double into int all fail.'},
{d:1,s:'initv',t:'Which default value?',z:['0','0.0','false','null'],c:[['int field',0],['double field',1],['boolean field',2],['String field',3],['Object[] element',3],['long[] element',0],['float field',1]],e:'Numeric fields default to zero, booleans to false and references to null. Local variables have no default value.'},
{d:5,s:'access',t:'Which access modifier?',z:['private','no modifier','protected','public'],c:[['Only inside the same class',0],['Only inside the same package',1],['Same package plus subclasses',2],['Visible everywhere',3],['Best choice for encapsulated fields',0],['Implicit for interface methods',3]],e:'From narrowest to widest: private, package-private (no modifier), protected and public. Interface members are implicitly public.'},
{d:8,s:'sb',t:'String, StringBuilder or both?',z:['String','StringBuilder','Both'],c:[['Immutable',0],['Has reverse()',1],['Has insert()',1],['Has length()',2],['equals() compares the text',0],['Has charAt()',2],['Has trim()',0],['append() changes the object',1]],e:'String is immutable and compares text with equals(). StringBuilder changes itself and keeps Object.equals(). Both have length() and charAt().'},
{d:7,s:'exc',t:'Which exception is thrown?',z:['ArithmeticException','NullPointerException','ArrayIndexOutOfBoundsException','ClassCastException','NumberFormatException'],c:[['int x = 5 / 0;',0],['String s = null; s.length();',1],['int[] a = new int[2]; a[2] = 1;',2],['Object o = "x"; Integer i = (Integer) o;',3],['Integer.parseInt("12a")',4]],e:'Each of these compiles and fails at runtime with one of the common unchecked exceptions named in the exam topics.'},
{d:6,s:'ovr',t:'Overloading or overriding?',z:['Overloading','Overriding'],c:[['Same name, different parameter list',0],['Same signature in a subclass',1],['Chosen at compile time',0],['Chosen at runtime by the object',1],['Cannot reduce visibility',1],['Can live in the same class',0],['@Override checks it',1]],e:'Overloading picks among methods with different parameters at compile time. Overriding replaces an inherited method and is chosen at runtime.'},
{d:6,s:'iface',t:'Abstract class, interface (Java 8) or both?',z:['Abstract class','Interface','Both'],c:[['Can have constructors',0],['Fields are public static final',1],['Can have static methods',2],['Uses the default keyword for methods',1],['A class can extend only one',0],['Can have abstract methods',2],['Can have instance fields with state',0]],e:'Both can declare abstract and static methods. Only abstract classes have constructors and instance state; only interfaces use default methods and are implemented many at a time.'}
];

const EX=C.map(c=>c[4]||'');
(window.GUIDES=window.GUIDES||[]).push({
  id:'oca808',name:'1Z0-808',title:'1Z0-808 pocket',acc:'#e76f00',
  sub:'Java SE 8 Programmer I · Oracle',
  exam:'2027-02-26T13:00:00+01:00',
  secPerQ:120*60/56,full:{n:56,games:0,note:'questions, like the real exam'},passAt:65,goal:75,pass:'The real exam has 56 questions in 120 minutes and needs 65%; a safe practice target is 75%.',
  U:Object.fromEntries(Object.entries(U).map(([k,v])=>[k,v[0]])),
  C:C.map(c=>c.slice(0,4)),Q,G,DN:DOM,EX
});
})();
