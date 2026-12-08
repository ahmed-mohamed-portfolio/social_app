import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { Subject } from 'rxjs';
import { IUser, ProviderEnum, UserInfo } from '../../../../interfaces/user-info';
import { ProfileDataService } from '../../../../services/profile-data.service';
import { LogoutService } from '../../../../services/logout.service';
import { SocketService } from '../../../../socket/socket.service';
import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let profileResponse: Subject<UserInfo>;

  beforeEach(async () => {
    profileResponse = new Subject<UserInfo>();
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([]),
        {
          provide: ProfileDataService,
          useValue: { getCurrentUserProfile: () => profileResponse.asObservable() }
        },
        { provide: LogoutService, useValue: jasmine.createSpyObj('LogoutService', ['signOut']) },
        { provide: SocketService, useValue: jasmine.createSpyObj('SocketService', ['connect']) }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
  });

  afterEach(() => {
    profileResponse.complete();
    localStorage.removeItem('id');
    localStorage.removeItem('provider');
  });

  it('loads the signed-in profile without reading a JWT from the frontend cookies', () => {
    localStorage.setItem('id', 'previous-user');
    fixture.detectChanges();
    const socketService = TestBed.inject(SocketService);
    expect(socketService.connect).not.toHaveBeenCalled();

    const user = {
      _id: 'current-user',
      firstName: 'Ahmed',
      lastName: 'Saleh',
      email: 'ahmed@example.com',
      provider: ProviderEnum.system
    } as IUser;
    profileResponse.next({ message: 'done', data: user });
    fixture.detectChanges();

    expect(component.userInfo()).toEqual(user);
    expect(localStorage.getItem('id')).toBe('current-user');
    expect(localStorage.getItem('provider')).toBe(String(ProviderEnum.system));
    expect(socketService.connect).toHaveBeenCalledTimes(1);
    expect(fixture.nativeElement.querySelector('a[href="/profile/current-user"]')).not.toBeNull();
  });
});
