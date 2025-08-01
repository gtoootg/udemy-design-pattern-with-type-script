export {}

abstract class TestTemplate{
   teardown(){
        console.log("tear down")
   }

   abstract setup()
   abstract execute()
}


class ItemServiceTest extends TestTemplate{
    setup() {
        console.log("setting up Itemservice test")
    }
    execute() {
        console.log("execute ItemServiceTest...")
    }

}

class UserServiceTest extends TestTemplate{
    setup() {
        console.log("setting up UserService test")
    }
    execute() {
        console.log("execute UserService Test...")
    }
}

function run(){
    const itemServiceTest = new ItemServiceTest();

    itemServiceTest.setup();
    itemServiceTest.execute();
    itemServiceTest.teardown();

    const userServiceTest = new UserServiceTest();

    userServiceTest.setup();
    userServiceTest.execute();
    userServiceTest.teardown();
}

run()