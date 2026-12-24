import java.net.URL;
import java.time.Duration;
import org.openqa.selenium.By;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.Assert;
import org.testng.annotations.*;

public class LoginTest {
    private RemoteWebDriver driver;

    @BeforeMethod
    public void open() throws Exception {
        driver = new RemoteWebDriver(new URL("http://localhost:4444"), new ChromeOptions());
        driver.get("http://web:3000"); // "web" is the Docker Compose service name
    }

    @AfterMethod(alwaysRun = true)
    public void close() { if (driver != null) driver.quit(); }

    private String login(String user, String pass) {
        driver.findElement(By.id("user")).sendKeys(user);
        driver.findElement(By.id("pass")).sendKeys(pass);
        driver.findElement(By.id("go")).click();
        new WebDriverWait(driver, Duration.ofSeconds(10))
            .until(ExpectedConditions.not(ExpectedConditions.textToBe(By.id("msg"), "")));
        return driver.findElement(By.id("msg")).getText();
    }

    @Test public void titleIsShown() { Assert.assertEquals(driver.findElement(By.id("title")).getText(), "Lab Login"); }
    @Test public void validLogin()   { Assert.assertEquals(login("student", "lab123"), "Welcome"); }
    @Test public void invalidLogin() { Assert.assertEquals(login("student", "bad"), "Invalid login"); }
}
