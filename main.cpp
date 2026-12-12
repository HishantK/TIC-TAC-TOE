#include<bits/stdc++.h>
using namespace std;

void print(vector<vector<char>>& v){
    int k = 0;
    for(int i = 0; i < 3; i++){
        for(int j = 0; j < 3; j++){
            if(v[i][j] == '*'){
                cout << " | " << k << " | "; 
            }else {
            cout << " | " << v[i][j] << " | ";}
            k++;
        }
        cout << endl;
    }
}

bool terminal(vector<vector<char>>& v){
    char x = 'X';
    char o = 'O';
    int n = 3;
    for(int i = 0; i < 3; i++){
        if(v[i][0] == v[i][1] && v[i][0] == v[i][2]){
            if(v[i][0] == x || v[i][0] == o) return true;
        }
    }
    for(int i = 0; i < 3; i++){
        if(v[0][i] == v[1][i] && v[0][i] == v[2][i]){
            if(v[0][i] == x || v[0][i] == o) return true; // fixed index
        }
    }
    if(v[0][0] == v[1][1] && v[0][0] == v[2][2]){
        if(v[0][0] == x || v[0][0] == o) return true;
    }
    if(v[0][2] == v[1][1] && v[0][2] == v[2][0]){
        if(v[0][2] == x || v[0][2] == o) return true; // fixed index
    }
    for(int i = 0; i < n; i++){
        for(int j = 0; j < n; j++){
            if(v[i][j] == '*') return false;
        }
    }
    return true;
}

int utility(const vector<vector<char>>& v){
    char x = 'X';
    char o = 'O';
    for(int i = 0; i < 3; i++){
        if(v[i][0] == v[i][1] && v[i][0] == v[i][2]){
            if(v[i][0] == x){
                return 1;
            } else if(v[i][0] == o){
                return -1;
            }
        }
    }
    for(int i = 0; i < 3; i++){
        if(v[0][i] == v[1][i] && v[0][i] == v[2][i]){
            if(v[0][i] == x){
                return 1;
            } else if(v[0][i] == o){
                return -1;
            }
        }
    }
    if(v[0][0] == v[1][1] && v[0][0] == v[2][2]){
        if(v[0][0] == x){
            return 1;
        } else if(v[0][0] == o){
            return -1;
        }
    }
    if(v[0][2] == v[1][1] && v[0][2] == v[2][0]){
        if(v[0][2] == x){ // fixed index
            return 1;
        } else if(v[0][2] == o){
            return -1;
        }
    }
    return 0;
}

vector<vector<char>> inpu(vector<vector<char>> v, int a, char c){
    switch(a){
        case 0: v[0][0] = c; break;
        case 1: v[0][1] = c; break;
        case 2: v[0][2] = c; break;
        case 3: v[1][0] = c; break;
        case 4: v[1][1] = c; break;
        case 5: v[1][2] = c; break;
        case 6: v[2][0] = c; break;
        case 7: v[2][1] = c; break;
        case 8: v[2][2] = c; break;
    }
    return v;
}

// Helper to evaluate leaf score without changing mx/mn return types
int mn_val(vector<vector<char>> v);

int mx_val(vector<vector<char>> v){
    if(terminal(v)) return utility(v);
    int maxa = -10;
    int k = 0;
    for(int i = 0; i < 3; i++){
        for(int j = 0; j < 3; j++){
            if(v[i][j] == '*'){
                maxa = max(maxa, mn_val(inpu(v, k, 'X')));
            }
            k++;
        }
    }
    return maxa;
}

int mn_val(vector<vector<char>> v){
    if(terminal(v)) return utility(v);
    int mina = 10;
    int k = 0;
    for(int i = 0; i < 3; i++){
        for(int j = 0; j < 3; j++){
            if(v[i][j] == '*'){
                mina = min(mina, mx_val(inpu(v, k, 'O')));
            }
            k++;
        }
    }
    return mina;
}

vector<vector<char>> mx(vector<vector<char>> v){
    if(terminal(v)) return v;
    vector<int> choices;
    int k = 0;
    for(int i = 0; i < 3; i++){
        for(int j = 0; j < 3; j++){
            if(v[i][j] == '*'){
                choices.push_back(k);
            }
            k++;
        }
    }
    int ind = -1;
    int maxa = -10;
    for(int i = 0; i < choices.size(); i++){
        int score = mn_val(inpu(v, choices[i], 'X'));
        if(score > maxa){
            maxa = score;
            ind = choices[i];
        }
    }
    return inpu(v, ind, 'X');
}

vector<vector<char>> mn(vector<vector<char>> v){
    if(terminal(v)) return v;
    vector<int> choices;
    int k = 0;
    for(int i = 0; i < 3; i++){
        for(int j = 0; j < 3; j++){
            if(v[i][j] == '*'){
                choices.push_back(k);
            }
            k++;
        }
    }
    int ind = -1;
    int mina = 10;
    for(int i = 0; i < choices.size(); i++){
        int score = mx_val(inpu(v, choices[i], 'O'));
        if(score < mina){
            mina = score;
            ind = choices[i];
        }
    }
    return inpu(v, ind, 'O');
}

void result(int a){
    if(a == 1) {
        cout << "Computer won" << endl;
    } else if(a == -1){
        cout << "Player won" << endl;
    } else {
        cout << "DRAW" << endl;
    }
}

vector<vector<char>> computer(vector<vector<char>> v){
    return mx(v);
}

vector<vector<char>> player(vector<vector<char>> v){
    print(v);
    cout << "Choose the index of the move you want to play" << endl;
    int a = 0;
    cin >> a;
    while(a < 0 || a > 8 || v[a / 3][a % 3] != '*'){
        cout << "Invalid move, try again: ";
        cin >> a;
    }
    v = inpu(v, a, 'O');
    return v;
}

bool gameloop(vector<vector<char>> v){
    v = player(v);
    if(terminal(v)){
        result(utility(v));
        print(v);
        return false;
    }
    print(v);
    v = computer(v);
    if(terminal(v)){
        result(utility(v));
        print(v);
        return false;
    }
    cout << "Computer's move:" << endl;
    return gameloop(v);
}

int main(){
    vector<vector<char>> v = {
        {'*','*','*'},
        {'*','*','*'},
        {'*','*','*'}
    };
    gameloop(v);
}
